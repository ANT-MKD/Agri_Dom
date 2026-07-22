import { useContext } from 'react';
import { RestaurantDataContext } from './restaurant-context';

export function useRestaurantData() {
  const ctx = useContext(RestaurantDataContext);
  if (!ctx) throw new Error('useRestaurantData must be used within RestaurantDataProvider');
  return ctx;
}
