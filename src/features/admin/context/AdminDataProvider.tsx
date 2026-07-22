import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { useToast } from '@/app/providers/useToast';
import { appendAuditLog, subscribeAuditLogs } from '@/lib/audit-log';
import {
  assignDriverToOrder,
  patchAdminOrderOnPlatform,
  syncAdminOrdersFromPlatform,
} from '@/lib/platform-sync';
import {
  DEFAULT_ADMIN_SETTINGS,
  INITIAL_ADMIN_DISPUTES,
  INITIAL_ADMIN_DRIVERS,
  INITIAL_ADMIN_FARMERS,
  INITIAL_ADMIN_RESTAURANTS,
  INITIAL_ADMIN_TICKETS,
} from '@/data/mock/admin';
import type {
  AdminDispute,
  AdminDisputeStatus,
  AdminDriverUser,
  AdminFarmerUser,
  AdminOrderStatus,
  AdminPlatformOrder,
  AdminPlatformSettings,
  AdminRestaurantUser,
  AdminSupportTicket,
  AdminTicketStatus,
  AdminUserStatus,
  VerificationDocStatus,
} from '@/types/admin';
import type { AuditLogEntry } from '@/lib/audit-log';
import {
  enrichDriver,
  enrichFarmer,
  enrichRestaurant,
  syncDriverVerifiedFlags,
} from '@/lib/admin-verification';

const STORAGE_KEY = 'diambar-admin-data';

interface PersistedAdminData {
  farmers: AdminFarmerUser[];
  restaurants: AdminRestaurantUser[];
  drivers: AdminDriverUser[];
  tickets: AdminSupportTicket[];
  disputes: AdminDispute[];
  settings: AdminPlatformSettings;
}

function normalizeData(raw: PersistedAdminData): PersistedAdminData {
  return {
    ...raw,
    farmers: raw.farmers.map((f) => enrichFarmer(f as AdminFarmerUser)),
    restaurants: raw.restaurants.map((r) => enrichRestaurant(r as AdminRestaurantUser)),
    drivers: raw.drivers.map((d) =>
      enrichDriver({
        ...d,
        licensePlate: d.licensePlate ?? '—',
        documentsVerified: d.documentsVerified ?? { license: false, idCard: false },
      } as AdminDriverUser),
    ),
  };
}

function loadStatic(): PersistedAdminData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return normalizeData(JSON.parse(raw) as PersistedAdminData);
    }
  } catch {
    /* ignore */
  }
  return normalizeData({
    farmers: INITIAL_ADMIN_FARMERS.map((f) => ({ ...f })) as AdminFarmerUser[],
    restaurants: INITIAL_ADMIN_RESTAURANTS.map((r) => ({ ...r })) as AdminRestaurantUser[],
    drivers: INITIAL_ADMIN_DRIVERS.map((d) => ({ ...d })) as AdminDriverUser[],
    tickets: INITIAL_ADMIN_TICKETS.map((t) => ({ ...t })),
    disputes: INITIAL_ADMIN_DISPUTES.map((d) => ({ ...d })),
    settings: { ...DEFAULT_ADMIN_SETTINGS },
  });
}

interface AdminDataContextValue {
  farmers: AdminFarmerUser[];
  restaurants: AdminRestaurantUser[];
  drivers: AdminDriverUser[];
  orders: AdminPlatformOrder[];
  tickets: AdminSupportTicket[];
  disputes: AdminDispute[];
  settings: AdminPlatformSettings;
  auditLogs: AuditLogEntry[];
  refreshOrders: () => void;
  setFarmerStatus: (id: string, status: AdminUserStatus) => void;
  setRestaurantStatus: (id: string, status: AdminUserStatus) => void;
  setDriverStatus: (id: string, status: AdminUserStatus) => void;
  toggleRestaurantPremium: (id: string) => void;
  verifyFarmer: (id: string) => void;
  verifyRestaurant: (id: string) => void;
  verifyDriverDocuments: (id: string) => void;
  setFarmerDocumentStatus: (id: string, docId: string, status: VerificationDocStatus) => void;
  setRestaurantDocumentStatus: (id: string, docId: string, status: VerificationDocStatus) => void;
  setDriverDocumentStatus: (id: string, docId: string, status: VerificationDocStatus) => void;
  setFarmerAdminNotes: (id: string, notes: string) => void;
  setRestaurantAdminNotes: (id: string, notes: string) => void;
  setDriverAdminNotes: (id: string, notes: string) => void;
  approveAllFarmerDocuments: (id: string) => void;
  approveAllRestaurantDocuments: (id: string) => void;
  approveAllDriverDocuments: (id: string) => void;
  rejectFarmerDossier: (id: string) => void;
  rejectRestaurantDossier: (id: string) => void;
  rejectDriverDossier: (id: string) => void;
  updateOrderStatus: (id: string, status: AdminOrderStatus) => void;
  assignDriver: (orderId: string, driverId: string) => void;
  updateTicketStatus: (id: string, status: AdminTicketStatus) => void;
  updateDisputeStatus: (id: string, status: AdminDisputeStatus) => void;
  updateSettings: (patch: Partial<AdminPlatformSettings>) => void;
  getOrderById: (id: string) => AdminPlatformOrder | undefined;
  getFarmerById: (id: string) => AdminFarmerUser | undefined;
  getRestaurantById: (id: string) => AdminRestaurantUser | undefined;
  getDriverById: (id: string) => AdminDriverUser | undefined;
  pendingUsersCount: number;
  openTicketsCount: number;
  activeDeliveriesCount: number;
}

const AdminDataContext = createContext<AdminDataContextValue | null>(null);

export function AdminDataProvider({ children }: { children: ReactNode }) {
  const { success } = useToast();
  const [data, setData] = useState<PersistedAdminData>(loadStatic);
  const [orders, setOrders] = useState<AdminPlatformOrder[]>(syncAdminOrdersFromPlatform);
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>([]);

  const refreshOrders = useCallback(() => {
    setOrders(syncAdminOrdersFromPlatform());
  }, []);

  useEffect(() => {
    refreshOrders();
    const interval = window.setInterval(refreshOrders, 5000);
    return () => window.clearInterval(interval);
  }, [refreshOrders]);

  useEffect(() => {
    const syncTickets = () => setData(loadStatic());
    window.addEventListener('diambar-admin-data', syncTickets);
    return () => window.removeEventListener('diambar-admin-data', syncTickets);
  }, []);

  useEffect(() => {
    const load = () => setAuditLogs(
      JSON.parse(localStorage.getItem('diambar-audit-log') ?? '[]') as AuditLogEntry[],
    );
    load();
    return subscribeAuditLogs(load);
  }, []);

  const persist = useCallback((next: PersistedAdminData) => {
    setData(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      /* ignore */
    }
  }, []);

  const setFarmerStatus = useCallback(
    (id: string, status: AdminUserStatus) => {
      const f = data.farmers.find((x) => x.id === id);
      persist({
        ...data,
        farmers: data.farmers.map((x) => (x.id === id ? { ...x, status } : x)),
      });
      appendAuditLog(`Agriculteur ${f?.name} → ${status}`, 'Admin', 'admin', id);
      success('Agriculteur mis à jour');
    },
    [data, persist, success],
  );

  const setRestaurantStatus = useCallback(
    (id: string, status: AdminUserStatus) => {
      persist({
        ...data,
        restaurants: data.restaurants.map((r) => (r.id === id ? { ...r, status } : r)),
      });
      appendAuditLog(`Restaurant → ${status}`, 'Admin', 'admin', id);
      success('Restaurant mis à jour');
    },
    [data, persist, success],
  );

  const setDriverStatus = useCallback(
    (id: string, status: AdminUserStatus) => {
      persist({
        ...data,
        drivers: data.drivers.map((d) => (d.id === id ? { ...d, status } : d)),
      });
      appendAuditLog(`Livreur → ${status}`, 'Admin', 'admin', id);
      success('Livreur mis à jour');
    },
    [data, persist, success],
  );

  const toggleRestaurantPremium = useCallback(
    (id: string) => {
      persist({
        ...data,
        restaurants: data.restaurants.map((r) =>
          r.id === id ? { ...r, isPremium: !r.isPremium } : r,
        ),
      });
      success('Abonnement Premium mis à jour');
    },
    [data, persist, success],
  );

  const verifyFarmer = useCallback(
    (id: string) => {
      persist({
        ...data,
        farmers: data.farmers.map((f) =>
          f.id === id
            ? {
                ...f,
                verified: true,
                status: 'active' as const,
                documents: (f.documents ?? []).map((d) => ({ ...d, status: 'approved' as const })),
              }
            : f,
        ),
      });
      appendAuditLog('Agriculteur vérifié', 'Admin', 'admin', id);
      success('Agriculteur vérifié et activé');
    },
    [data, persist, success],
  );

  const verifyRestaurant = useCallback(
    (id: string) => {
      persist({
        ...data,
        restaurants: data.restaurants.map((r) =>
          r.id === id
            ? {
                ...r,
                status: 'active' as const,
                documents: (r.documents ?? []).map((d) => ({ ...d, status: 'approved' as const })),
              }
            : r,
        ),
      });
      appendAuditLog('Restaurant validé', 'Admin', 'admin', id);
      success('Restaurant validé et activé');
    },
    [data, persist, success],
  );

  const verifyDriverDocuments = useCallback(
    (id: string) => {
      const docs = data.drivers.find((d) => d.id === id)?.documents ?? [];
      const flags = { license: true, idCard: true };
      persist({
        ...data,
        drivers: data.drivers.map((d) =>
          d.id === id
            ? {
                ...d,
                documentsVerified: flags,
                status: 'active' as const,
                documents: docs.map((doc) => ({ ...doc, status: 'approved' as const })),
              }
            : d,
        ),
      });
      appendAuditLog('Documents livreur validés', 'Admin', 'admin', id);
      success('Documents validés — livreur activé');
    },
    [data, persist, success],
  );

  const setFarmerDocumentStatus = useCallback(
    (id: string, docId: string, status: VerificationDocStatus) => {
      persist({
        ...data,
        farmers: data.farmers.map((f) =>
          f.id === id
            ? {
                ...f,
                documents: (f.documents ?? []).map((d) =>
                  d.id === docId ? { ...d, status } : d,
                ),
              }
            : f,
        ),
      });
    },
    [data, persist],
  );

  const setRestaurantDocumentStatus = useCallback(
    (id: string, docId: string, status: VerificationDocStatus) => {
      persist({
        ...data,
        restaurants: data.restaurants.map((r) =>
          r.id === id
            ? {
                ...r,
                documents: (r.documents ?? []).map((d) => (d.id === docId ? { ...d, status } : d)),
              }
            : r,
        ),
      });
    },
    [data, persist],
  );

  const setDriverDocumentStatus = useCallback(
    (id: string, docId: string, status: VerificationDocStatus) => {
      persist({
        ...data,
        drivers: data.drivers.map((d) => {
          if (d.id !== id) return d;
          const documents = (d.documents ?? []).map((doc) =>
            doc.id === docId ? { ...doc, status } : doc,
          );
          return {
            ...d,
            documents,
            documentsVerified: syncDriverVerifiedFlags(documents),
          };
        }),
      });
    },
    [data, persist],
  );

  const setFarmerAdminNotes = useCallback(
    (id: string, notes: string) => {
      persist({
        ...data,
        farmers: data.farmers.map((f) => (f.id === id ? { ...f, adminNotes: notes } : f)),
      });
    },
    [data, persist],
  );

  const setRestaurantAdminNotes = useCallback(
    (id: string, notes: string) => {
      persist({
        ...data,
        restaurants: data.restaurants.map((r) => (r.id === id ? { ...r, adminNotes: notes } : r)),
      });
    },
    [data, persist],
  );

  const setDriverAdminNotes = useCallback(
    (id: string, notes: string) => {
      persist({
        ...data,
        drivers: data.drivers.map((d) => (d.id === id ? { ...d, adminNotes: notes } : d)),
      });
    },
    [data, persist],
  );

  const approveAllFarmerDocuments = useCallback(
    (id: string) => {
      persist({
        ...data,
        farmers: data.farmers.map((f) =>
          f.id === id
            ? {
                ...f,
                documents: (f.documents ?? []).map((d) => ({ ...d, status: 'approved' as const })),
              }
            : f,
        ),
      });
      success('Documents agriculteur validés');
    },
    [data, persist, success],
  );

  const approveAllRestaurantDocuments = useCallback(
    (id: string) => {
      persist({
        ...data,
        restaurants: data.restaurants.map((r) =>
          r.id === id
            ? {
                ...r,
                documents: (r.documents ?? []).map((d) => ({ ...d, status: 'approved' as const })),
              }
            : r,
        ),
      });
      success('Documents restaurant validés');
    },
    [data, persist, success],
  );

  const approveAllDriverDocuments = useCallback(
    (id: string) => {
      persist({
        ...data,
        drivers: data.drivers.map((d) => {
          if (d.id !== id) return d;
          const documents = (d.documents ?? []).map((doc) => ({
            ...doc,
            status: 'approved' as const,
          }));
          return {
            ...d,
            documents,
            documentsVerified: { license: true, idCard: true },
          };
        }),
      });
      success('Documents livreur validés');
    },
    [data, persist, success],
  );

  const rejectFarmerDossier = useCallback(
    (id: string) => {
      persist({
        ...data,
        farmers: data.farmers.map((f) =>
          f.id === id
            ? {
                ...f,
                verified: false,
                status: 'suspended' as const,
                documents: (f.documents ?? []).map((d) =>
                  d.status === 'pending' ? { ...d, status: 'rejected' as const } : d,
                ),
              }
            : f,
        ),
      });
      appendAuditLog('Dossier agriculteur rejeté', 'Admin', 'admin', id);
      success('Dossier rejeté — compte suspendu');
    },
    [data, persist, success],
  );

  const rejectRestaurantDossier = useCallback(
    (id: string) => {
      persist({
        ...data,
        restaurants: data.restaurants.map((r) =>
          r.id === id
            ? {
                ...r,
                status: 'suspended' as const,
                documents: (r.documents ?? []).map((d) =>
                  d.status === 'pending' ? { ...d, status: 'rejected' as const } : d,
                ),
              }
            : r,
        ),
      });
      appendAuditLog('Dossier restaurant rejeté', 'Admin', 'admin', id);
      success('Dossier rejeté — compte suspendu');
    },
    [data, persist, success],
  );

  const rejectDriverDossier = useCallback(
    (id: string) => {
      persist({
        ...data,
        drivers: data.drivers.map((d) =>
          d.id === id
            ? {
                ...d,
                status: 'suspended' as const,
                documentsVerified: { license: false, idCard: false },
                documents: (d.documents ?? []).map((doc) =>
                  doc.status === 'pending' ? { ...doc, status: 'rejected' as const } : doc,
                ),
              }
            : d,
        ),
      });
      appendAuditLog('Dossier livreur rejeté', 'Admin', 'admin', id);
      success('Dossier rejeté — compte suspendu');
    },
    [data, persist, success],
  );

  const updateOrderStatus = useCallback(
    (id: string, status: AdminOrderStatus) => {
      const order = orders.find((o) => o.id === id);
      if (order) {
        patchAdminOrderOnPlatform(order.reference, status, order.driverName);
      }
      refreshOrders();
      appendAuditLog(`Commande ${order?.reference} → ${status}`, 'Admin', 'admin', id);
      success('Statut commande synchronisé');
    },
    [orders, refreshOrders, success],
  );

  const assignDriver = useCallback(
    (orderId: string, driverId: string) => {
      const order = orders.find((o) => o.id === orderId);
      const driver = data.drivers.find((d) => d.id === driverId);
      if (!order || !driver) return;
      assignDriverToOrder(order.reference, driver.name);
      refreshOrders();
      appendAuditLog(
        `${driver.name} assigné à ${order.reference}`,
        'Admin',
        'admin',
        orderId,
      );
      success(`${driver.name} assigné à la commande`);
    },
    [orders, data.drivers, refreshOrders, success],
  );

  const updateTicketStatus = useCallback(
    (id: string, status: AdminTicketStatus) => {
      persist({
        ...data,
        tickets: data.tickets.map((t) => (t.id === id ? { ...t, status } : t)),
      });
      success('Ticket mis à jour');
    },
    [data, persist, success],
  );

  const updateDisputeStatus = useCallback(
    (id: string, status: AdminDisputeStatus) => {
      persist({
        ...data,
        disputes: data.disputes.map((d) => (d.id === id ? { ...d, status } : d)),
      });
      success('Litige mis à jour');
    },
    [data, persist, success],
  );

  const updateSettings = useCallback(
    (patch: Partial<AdminPlatformSettings>) => {
      persist({ ...data, settings: { ...data.settings, ...patch } });
      try {
        localStorage.setItem('diambar-platform-settings', JSON.stringify({ ...data.settings, ...patch }));
      } catch {
        /* ignore */
      }
      appendAuditLog('Paramètres plateforme modifiés');
      success('Paramètres enregistrés');
    },
    [data, persist, success],
  );

  const getOrderById = useCallback(
    (id: string) => orders.find((o) => o.id === id || o.reference === id),
    [orders],
  );

  const getFarmerById = useCallback(
    (id: string) => data.farmers.find((f) => f.id === id),
    [data.farmers],
  );

  const getRestaurantById = useCallback(
    (id: string) => data.restaurants.find((r) => r.id === id),
    [data.restaurants],
  );

  const getDriverById = useCallback(
    (id: string) => data.drivers.find((d) => d.id === id),
    [data.drivers],
  );

  const pendingUsersCount = useMemo(
    () =>
      [...data.farmers, ...data.restaurants, ...data.drivers].filter(
        (u) => u.status === 'pending',
      ).length,
    [data],
  );

  const openTicketsCount = useMemo(
    () => data.tickets.filter((t) => t.status !== 'resolved').length,
    [data.tickets],
  );

  const activeDeliveriesCount = useMemo(
    () => orders.filter((o) => o.status === 'in_delivery').length,
    [orders],
  );

  const value = useMemo(
    () => ({
      farmers: data.farmers,
      restaurants: data.restaurants,
      drivers: data.drivers,
      orders,
      tickets: data.tickets,
      disputes: data.disputes,
      settings: data.settings,
      auditLogs,
      refreshOrders,
      setFarmerStatus,
      setRestaurantStatus,
      setDriverStatus,
      toggleRestaurantPremium,
      verifyFarmer,
      verifyRestaurant,
      verifyDriverDocuments,
      setFarmerDocumentStatus,
      setRestaurantDocumentStatus,
      setDriverDocumentStatus,
      setFarmerAdminNotes,
      setRestaurantAdminNotes,
      setDriverAdminNotes,
      approveAllFarmerDocuments,
      approveAllRestaurantDocuments,
      approveAllDriverDocuments,
      rejectFarmerDossier,
      rejectRestaurantDossier,
      rejectDriverDossier,
      updateOrderStatus,
      assignDriver,
      updateTicketStatus,
      updateDisputeStatus,
      updateSettings,
      getOrderById,
      getFarmerById,
      getRestaurantById,
      getDriverById,
      pendingUsersCount,
      openTicketsCount,
      activeDeliveriesCount,
    }),
    [
      data,
      orders,
      auditLogs,
      refreshOrders,
      setFarmerStatus,
      setRestaurantStatus,
      setDriverStatus,
      toggleRestaurantPremium,
      verifyFarmer,
      verifyRestaurant,
      verifyDriverDocuments,
      setFarmerDocumentStatus,
      setRestaurantDocumentStatus,
      setDriverDocumentStatus,
      setFarmerAdminNotes,
      setRestaurantAdminNotes,
      setDriverAdminNotes,
      approveAllFarmerDocuments,
      approveAllRestaurantDocuments,
      approveAllDriverDocuments,
      rejectFarmerDossier,
      rejectRestaurantDossier,
      rejectDriverDossier,
      updateOrderStatus,
      assignDriver,
      updateTicketStatus,
      updateDisputeStatus,
      updateSettings,
      getOrderById,
      getFarmerById,
      getRestaurantById,
      getDriverById,
      pendingUsersCount,
      openTicketsCount,
      activeDeliveriesCount,
    ],
  );

  return <AdminDataContext.Provider value={value}>{children}</AdminDataContext.Provider>;
}

export function useAdminData() {
  const ctx = useContext(AdminDataContext);
  if (!ctx) throw new Error('useAdminData must be used within AdminDataProvider');
  return ctx;
}
