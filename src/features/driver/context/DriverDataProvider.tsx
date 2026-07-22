import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { useToast } from '@/app/providers/useToast';
import {
  DRIVER_PROFILE,
  INITIAL_DRIVER_MISSIONS,
  INITIAL_DRIVER_PAYOUTS,
} from '@/data/mock/driver';
import { GEO } from '@/data/mock/geo';
import {
  DRIVER_DISPLAY_NAME,
  loadPlatformOrders,
  updatePlatformOrder,
} from '@/lib/platform-orders';
import type {
  DriverMission,
  DriverMissionStep,
  DriverPayout,
  DriverProfileData,
} from '@/types/driver';
import type { FarmerOrder } from '@/types/farmer';

const MISSIONS_KEY = 'diambar-driver-missions';
const PAYOUTS_KEY = 'diambar-driver-payouts';
const PROFILE_KEY = 'diambar-driver-profile';
const STEP_ORDER: DriverMissionStep[] = ['pickup', 'transit', 'dropoff', 'done'];

const DEFAULT_PROFILE: DriverProfileData = {
  vehicle: DRIVER_PROFILE.vehicle,
  licensePlate: DRIVER_PROFILE.licensePlate,
  licenseNumber: DRIVER_PROFILE.licenseNumber,
  available: true,
  wavePhone: DRIVER_PROFILE.wavePhone,
  orangePhone: DRIVER_PROFILE.orangePhone,
  zones: [...DRIVER_PROFILE.zones],
};

function ensureMissionShape(m: DriverMission): DriverMission {
  const tpl = INITIAL_DRIVER_MISSIONS.find((t) => t.id === m.id || t.reference === m.reference);
  return {
    ...m,
    pickup: m.pickup ?? tpl?.pickup ?? { ...GEO.thies, label: m.pickupAddress },
    dropoff: m.dropoff ?? tpl?.dropoff ?? { ...GEO.dakar, label: m.dropoffAddress },
    proofCode: m.proofCode ?? tpl?.proofCode ?? `DIA-${m.reference.replace('CMD-', '')}`,
    chatThreadId: m.chatThreadId ?? tpl?.chatThreadId,
  };
}

function mergeMissionsWithOrders(missions: DriverMission[], orders: FarmerOrder[]): DriverMission[] {
  return missions.map((raw) => {
    const m = ensureMissionShape(raw);
    const order = orders.find((o) => o.id === m.reference);
    if (!order) return m;

    if (order.status === 'delivered') {
      return { ...m, status: 'completed' as const, step: 'done' as const };
    }
    if (
      order.status === 'in_delivery' &&
      order.driverName === DRIVER_DISPLAY_NAME &&
      m.status !== 'completed'
    ) {
      const step =
        m.status === 'active' ? m.step : ('transit' as DriverMissionStep);
      return { ...m, status: 'active' as const, step };
    }
    if (
      (order.status === 'ready' || order.status === 'confirmed') &&
      !order.driverName &&
      m.status !== 'completed'
    ) {
      return { ...m, status: 'available' as const, step: 'pickup' as const };
    }
    return m;
  });
}

function loadMissions(): DriverMission[] {
  let base = INITIAL_DRIVER_MISSIONS.map((m) => ({ ...m }));
  try {
    const raw = localStorage.getItem(MISSIONS_KEY);
    if (raw) base = JSON.parse(raw) as DriverMission[];
  } catch {
    /* ignore */
  }
  const orders = loadPlatformOrders();
  return mergeMissionsWithOrders(base, orders);
}

function loadPayouts(): DriverPayout[] {
  try {
    const raw = localStorage.getItem(PAYOUTS_KEY);
    if (raw) return JSON.parse(raw) as DriverPayout[];
  } catch {
    /* ignore */
  }
  return INITIAL_DRIVER_PAYOUTS.map((p) => ({ ...p }));
}

function loadProfile(): DriverProfileData {
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    if (raw) return { ...DEFAULT_PROFILE, ...(JSON.parse(raw) as DriverProfileData) };
  } catch {
    /* ignore */
  }
  return { ...DEFAULT_PROFILE };
}

interface DriverDataContextValue {
  missions: DriverMission[];
  payouts: DriverPayout[];
  profile: DriverProfileData;
  activeMission: DriverMission | undefined;
  availableCount: number;
  acceptMission: (id: string) => boolean;
  advanceStep: (id: string) => void;
  completeMission: (id: string, proofInput?: string) => boolean;
  cancelMission: (id: string) => void;
  updateProfile: (patch: Partial<DriverProfileData>) => void;
  requestPayout: () => void;
}

const DriverDataContext = createContext<DriverDataContextValue | null>(null);

export function DriverDataProvider({ children }: { children: ReactNode }) {
  const { success, error } = useToast();
  const [missions, setMissions] = useState<DriverMission[]>(loadMissions);
  const [payouts, setPayouts] = useState<DriverPayout[]>(loadPayouts);
  const [profile, setProfile] = useState<DriverProfileData>(loadProfile);
  const persistMissions = useCallback((next: DriverMission[]) => {
    const merged = mergeMissionsWithOrders(next, loadPlatformOrders());
    setMissions(merged);
    try {
      localStorage.setItem(MISSIONS_KEY, JSON.stringify(merged));
    } catch {
      /* ignore */
    }
  }, []);

  const persistPayouts = useCallback((next: DriverPayout[]) => {
    setPayouts(next);
    try {
      localStorage.setItem(PAYOUTS_KEY, JSON.stringify(next));
    } catch {
      /* ignore */
    }
  }, []);

  const activeMission = useMemo(
    () => missions.find((m) => m.status === 'active'),
    [missions],
  );

  const availableCount = useMemo(
    () => missions.filter((m) => m.status === 'available').length,
    [missions],
  );

  const acceptMission = useCallback(
    (id: string): boolean => {
      if (!profile.available) {
        error('Activez votre disponibilité dans les paramètres');
        return false;
      }
      if (missions.some((m) => m.status === 'active')) {
        error('Terminez la mission en cours avant d’en accepter une autre');
        return false;
      }
      const mission = missions.find((m) => m.id === id);
      if (!mission || mission.status !== 'available') return false;

      const now = new Date().toISOString();
      updatePlatformOrder(mission.reference, {
        status: 'in_delivery',
        driverName: DRIVER_DISPLAY_NAME,
        timeline: [
          ...(loadPlatformOrders().find((o) => o.id === mission.reference)?.timeline ?? []),
          { status: 'En livraison', at: now },
        ],
      });

      persistMissions(
        missions.map((m) =>
          m.id === id
            ? { ...m, status: 'active' as const, step: 'pickup' as const }
            : m,
        ),
      );
      success(`Mission ${mission.reference} acceptée`);
      return true;
    },
    [missions, persistMissions, profile.available, error, success],
  );

  const advanceStep = useCallback(
    (id: string) => {
      persistMissions(
        missions.map((m) => {
          if (m.id !== id || m.status !== 'active') return m;
          const idx = STEP_ORDER.indexOf(m.step);
          const nextStep = STEP_ORDER[Math.min(idx + 1, STEP_ORDER.length - 1)];
          if (nextStep === 'transit' && m.step === 'pickup') {
            const order = loadPlatformOrders().find((o) => o.id === m.reference);
            if (order) {
              updatePlatformOrder(m.reference, {
                timeline: [
                  ...order.timeline,
                  { status: 'Colis récupéré', at: new Date().toISOString() },
                ],
              });
            }
          }
          return { ...m, step: nextStep };
        }),
      );
      success('Étape validée');
    },
    [missions, persistMissions, success],
  );

  const completeMission = useCallback(
    (id: string, proofInput?: string): boolean => {
      const mission = missions.find((m) => m.id === id);
      if (!mission || mission.status !== 'active') return false;

      if (mission.proofCode && proofInput?.trim().toUpperCase() !== mission.proofCode) {
        error('Code de confirmation incorrect');
        return false;
      }

      const now = new Date().toISOString();
      updatePlatformOrder(mission.reference, {
        status: 'delivered',
        timeline: [
          ...(loadPlatformOrders().find((o) => o.id === mission.reference)?.timeline ?? []),
          { status: 'Livrée', at: now },
        ],
      });

      const method = profile.wavePhone ? ('Wave' as const) : ('Orange Money' as const);
      const newPayout: DriverPayout = {
        id: `dp${Date.now()}`,
        date: now.slice(0, 10),
        missionRef: mission.reference,
        amount: mission.fee,
        method,
        status: 'pending',
      };
      persistPayouts([newPayout, ...payouts.filter((p) => p.missionRef !== mission.reference)]);

      persistMissions(
        missions.map((m) =>
          m.id === id ? { ...m, status: 'completed' as const, step: 'done' as const } : m,
        ),
      );
      success(`Livraison confirmée · ${mission.fee.toLocaleString('fr-FR')} FCFA en attente`);
      return true;
    },
    [missions, payouts, persistMissions, persistPayouts, profile.wavePhone, error, success],
  );

  const cancelMission = useCallback(
    (id: string) => {
      const mission = missions.find((m) => m.id === id);
      if (!mission || mission.status !== 'active') return;

      updatePlatformOrder(mission.reference, {
        status: 'ready',
        driverName: undefined,
        timeline: [
          ...(loadPlatformOrders().find((o) => o.id === mission.reference)?.timeline ?? []),
          { status: 'Mission annulée par le livreur', at: new Date().toISOString() },
        ],
      });

      persistMissions(
        missions.map((m) =>
          m.id === id ? { ...m, status: 'available' as const, step: 'pickup' as const } : m,
        ),
      );
      success('Mission annulée — remise en file d’attente');
    },
    [missions, persistMissions, success],
  );

  const updateProfile = useCallback((patch: Partial<DriverProfileData>) => {
    setProfile((prev) => {
      const next = { ...prev, ...patch };
      try {
        localStorage.setItem(PROFILE_KEY, JSON.stringify(next));
      } catch {
        /* ignore */
      }
      return next;
    });
    success('Profil enregistré');
  }, [success]);

  const requestPayout = useCallback(() => {
    const pending = payouts.filter((p) => p.status === 'pending');
    if (pending.length === 0) {
      success('Aucun paiement en attente');
      return;
    }
    const total = pending.reduce((a, p) => a + p.amount, 0);
    persistPayouts(
      payouts.map((p) => (p.status === 'pending' ? { ...p, status: 'paid' as const } : p)),
    );
    success(
      `${total.toLocaleString('fr-FR')} FCFA transférés sur ${profile.wavePhone ? 'Wave' : 'Orange Money'} (simulation)`,
    );
  }, [payouts, persistPayouts, profile.wavePhone, success]);

  const value = useMemo(
    () => ({
      missions,
      payouts,
      profile,
      activeMission,
      availableCount,
      acceptMission,
      advanceStep,
      completeMission,
      cancelMission,
      updateProfile,
      requestPayout,
    }),
    [
      missions,
      payouts,
      profile,
      activeMission,
      availableCount,
      acceptMission,
      advanceStep,
      completeMission,
      cancelMission,
      updateProfile,
      requestPayout,
    ],
  );

  return <DriverDataContext.Provider value={value}>{children}</DriverDataContext.Provider>;
}

export function useDriverData() {
  const ctx = useContext(DriverDataContext);
  if (!ctx) throw new Error('useDriverData must be used within DriverDataProvider');
  return ctx;
}
