import { describe, expect, it } from 'vitest';
import { farmerToRestaurantStatus, restaurantToFarmerStatus } from './order-bridge';

describe('order-bridge status mapping', () => {
  it('mappe ready agriculteur → preparing restaurant', () => {
    expect(farmerToRestaurantStatus('ready')).toBe('preparing');
  });

  it('mappe preparing restaurant → ready agriculteur', () => {
    expect(restaurantToFarmerStatus('preparing')).toBe('ready');
  });

  it('conserve delivered et cancelled', () => {
    expect(farmerToRestaurantStatus('delivered')).toBe('delivered');
    expect(restaurantToFarmerStatus('cancelled')).toBe('cancelled');
  });
});
