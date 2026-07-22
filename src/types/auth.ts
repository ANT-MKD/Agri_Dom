import type { UserRole } from './index';

export interface AuthUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  city: string;
  role: UserRole;
  displayName: string;
}

export interface RegisterFormData {
  role: UserRole | null;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  city: string;
  adminCode: string;
  // Agriculteur
  farmName: string;
  farmLocation: string;
  farmSize: string;
  productTypes: string[];
  // Restaurant
  restaurantName: string;
  cuisineType: string;
  restaurantAddress: string;
  restaurantPhone: string;
  ninea: string;
  // Livreur
  vehicleType: string;
  licenseNumber: string;
  deliveryZones: string[];
}

export const INITIAL_REGISTER_FORM: RegisterFormData = {
  role: null,
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: '',
  city: 'Dakar',
  adminCode: '',
  farmName: '',
  farmLocation: '',
  farmSize: '',
  productTypes: [],
  restaurantName: '',
  cuisineType: 'Senegalaise',
  restaurantAddress: '',
  restaurantPhone: '',
  ninea: '',
  vehicleType: 'Moto',
  licenseNumber: '',
  deliveryZones: [],
};
