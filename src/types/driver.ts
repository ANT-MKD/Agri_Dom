export type DriverMissionStatus = 'available' | 'active' | 'completed';

export type DriverMissionStep = 'pickup' | 'transit' | 'dropoff' | 'done';

export interface GeoCoord {
  lat: number;
  lng: number;
  label: string;
}

export interface DriverMission {
  id: string;
  reference: string;
  status: DriverMissionStatus;
  step: DriverMissionStep;
  pickupAddress: string;
  pickupContact: string;
  pickupPhone: string;
  dropoffRestaurant: string;
  dropoffAddress: string;
  dropoffPhone: string;
  pickup: GeoCoord;
  dropoff: GeoCoord;
  distanceKm: number;
  fee: number;
  itemsSummary: string;
  createdAt: string;
  etaMinutes?: number;
  chatThreadId?: string;
  proofCode?: string;
}

export interface DriverProfileData {
  vehicle: string;
  licensePlate: string;
  licenseNumber: string;
  available: boolean;
  wavePhone: string;
  orangePhone: string;
  zones: string[];
}

export interface DriverPayout {
  id: string;
  date: string;
  missionRef: string;
  amount: number;
  method: 'Wave' | 'Orange Money';
  status: 'paid' | 'pending';
}

export interface DriverWeeklyEarning {
  day: string;
  amount: number;
  missions: number;
}
