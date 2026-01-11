import { describe, it, expect } from 'vitest';
import {
  calculatePrice,
  calculateEstimatedDuration,
  validatePricingInput,
} from './calculator';
import { DEFAULT_PRICING_CONFIG } from './schema';

describe('Pricing Calculator', () => {
  const config = DEFAULT_PRICING_CONFIG;

  describe('calculatePrice', () => {
    it('calculates standard cleaning for small home', () => {
      const result = calculatePrice(
        {
          serviceType: 'standard',
          sqftValue: 800,
          bedrooms: 2,
          bathrooms: 1,
          spacesSelected: [],
          addOnsSelected: [],
          frequency: 'one-time',
        },
        config
      );

      expect(result.basePrice).toBe(150); // $150 for 0-1000 sqft tier
      expect(result.bedroomAdjustment).toBe(60); // 2 * $30
      expect(result.bathroomAdjustment).toBe(25); // 1 * $25
      expect(result.total).toBeGreaterThan(150);
    });

    it('applies service type multipliers', () => {
      const standard = calculatePrice(
        {
          serviceType: 'standard',
          sqftValue: 1500,
          bedrooms: 0,
          bathrooms: 0,
          spacesSelected: [],
          addOnsSelected: [],
          frequency: 'one-time',
        },
        config
      );

      const deep = calculatePrice(
        {
          serviceType: 'deep',
          sqftValue: 1500,
          bedrooms: 0,
          bathrooms: 0,
          spacesSelected: [],
          addOnsSelected: [],
          frequency: 'one-time',
        },
        config
      );

      expect(deep.basePrice).toBeCloseTo(standard.basePrice * 1.5);
    });

    it('applies frequency discounts correctly', () => {
      const oneTime = calculatePrice(
        {
          serviceType: 'standard',
          sqftValue: 1500,
          bedrooms: 2,
          bathrooms: 1,
          spacesSelected: [],
          addOnsSelected: [],
          frequency: 'one-time',
        },
        config
      );

      const weekly = calculatePrice(
        {
          serviceType: 'standard',
          sqftValue: 1500,
          bedrooms: 2,
          bathrooms: 1,
          spacesSelected: [],
          addOnsSelected: [],
          frequency: 'weekly',
        },
        config
      );

      // Weekly should be 15% less
      expect(weekly.total).toBeLessThan(oneTime.total);
      expect(weekly.frequencyDiscount).toBeGreaterThan(0);
    });

    it('adds space fees', () => {
      const noSpaces = calculatePrice(
        {
          serviceType: 'standard',
          sqftValue: 1500,
          bedrooms: 2,
          bathrooms: 1,
          spacesSelected: [],
          addOnsSelected: [],
          frequency: 'one-time',
        },
        config
      );

      const withSpaces = calculatePrice(
        {
          serviceType: 'standard',
          sqftValue: 1500,
          bedrooms: 2,
          bathrooms: 1,
          spacesSelected: ['kitchen', 'living-room'],
          addOnsSelected: [],
          frequency: 'one-time',
        },
        config
      );

      expect(withSpaces.spaceFees).toBe(40 + 35); // kitchen + living room
      expect(withSpaces.total).toBeGreaterThan(noSpaces.total);
    });

    it('adds add-on fees', () => {
      const noAddOns = calculatePrice(
        {
          serviceType: 'standard',
          sqftValue: 1500,
          bedrooms: 2,
          bathrooms: 1,
          spacesSelected: [],
          addOnsSelected: [],
          frequency: 'one-time',
        },
        config
      );

      const withAddOns = calculatePrice(
        {
          serviceType: 'standard',
          sqftValue: 1500,
          bedrooms: 2,
          bathrooms: 1,
          spacesSelected: [],
          addOnsSelected: ['oven', 'inside_fridge'],
          frequency: 'one-time',
        },
        config
      );

      expect(withAddOns.addOnFees).toBe(40 + 30); // oven + fridge
      expect(withAddOns.total).toBeGreaterThan(noAddOns.total);
    });

    it('applies minimum charge', () => {
      const result = calculatePrice(
        {
          serviceType: 'standard',
          sqftValue: 500,
          bedrooms: 0,
          bathrooms: 0,
          spacesSelected: [],
          addOnsSelected: [],
          frequency: 'one-time',
        },
        config
      );

      // Small home should hit minimum charge
      expect(result.total).toBeGreaterThanOrEqual(config.minCharge);
    });

    it('includes travel fee', () => {
      const result = calculatePrice(
        {
          serviceType: 'standard',
          sqftValue: 1500,
          bedrooms: 2,
          bathrooms: 1,
          spacesSelected: [],
          addOnsSelected: [],
          frequency: 'one-time',
        },
        config
      );

      expect(result.travelFee).toBe(config.travelFee);
    });

    it('calculates complex booking correctly', () => {
      const result = calculatePrice(
        {
          serviceType: 'deep',
          sqftValue: 2500,
          bedrooms: 4,
          bathrooms: 3,
          spacesSelected: ['kitchen', 'living-room', 'dining', 'office'],
          addOnsSelected: ['oven', 'inside_fridge', 'windows_interior'],
          frequency: 'biweekly',
        },
        config
      );

      // Should have all components
      expect(result.basePrice).toBeGreaterThan(0);
      expect(result.bedroomAdjustment).toBeGreaterThan(0);
      expect(result.bathroomAdjustment).toBeGreaterThan(0);
      expect(result.spaceFees).toBeGreaterThan(0);
      expect(result.addOnFees).toBeGreaterThan(0);
      expect(result.frequencyDiscount).toBeGreaterThan(0);
      expect(result.total).toBeGreaterThan(0);
    });
  });

  describe('calculateEstimatedDuration', () => {
    it('calculates duration for standard home', () => {
      const duration = calculateEstimatedDuration(
        {
          serviceType: 'standard',
          sqftValue: 1500,
          bedrooms: 3,
          bathrooms: 2,
          spacesSelected: [],
          addOnsSelected: [],
          frequency: 'one-time',
        },
        config
      );

      // Should be reasonable duration in minutes
      expect(duration).toBeGreaterThan(0);
      expect(duration).toBeLessThan(600); // Less than 10 hours
    });

    it('adds duration for add-ons', () => {
      const noAddOns = calculateEstimatedDuration(
        {
          serviceType: 'standard',
          sqftValue: 1500,
          bedrooms: 3,
          bathrooms: 2,
          spacesSelected: [],
          addOnsSelected: [],
          frequency: 'one-time',
        },
        config
      );

      const withAddOns = calculateEstimatedDuration(
        {
          serviceType: 'standard',
          sqftValue: 1500,
          bedrooms: 3,
          bathrooms: 2,
          spacesSelected: [],
          addOnsSelected: ['oven', 'inside_fridge'],
          frequency: 'one-time',
        },
        config
      );

      expect(withAddOns).toBeGreaterThan(noAddOns);
    });
  });

  describe('validatePricingInput', () => {
    it('validates correct input', () => {
      const result = validatePricingInput(
        {
          serviceType: 'standard',
          sqftValue: 1500,
          bedrooms: 3,
          bathrooms: 2,
          spacesSelected: ['kitchen'],
          addOnsSelected: ['oven'],
          frequency: 'one-time',
        },
        config
      );

      expect(result.valid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });

    it('rejects invalid service type', () => {
      const result = validatePricingInput(
        {
          serviceType: 'invalid' as any,
          sqftValue: 1500,
          bedrooms: 3,
          bathrooms: 2,
          spacesSelected: [],
          addOnsSelected: [],
          frequency: 'one-time',
        },
        config
      );

      expect(result.valid).toBe(false);
      expect(result.errors.length).toBeGreaterThan(0);
    });

    it('rejects invalid space', () => {
      const result = validatePricingInput(
        {
          serviceType: 'standard',
          sqftValue: 1500,
          bedrooms: 3,
          bathrooms: 2,
          spacesSelected: ['invalid-space'],
          addOnsSelected: [],
          frequency: 'one-time',
        },
        config
      );

      expect(result.valid).toBe(false);
    });

    it('rejects invalid add-on', () => {
      const result = validatePricingInput(
        {
          serviceType: 'standard',
          sqftValue: 1500,
          bedrooms: 3,
          bathrooms: 2,
          spacesSelected: [],
          addOnsSelected: ['invalid-addon'],
          frequency: 'one-time',
        },
        config
      );

      expect(result.valid).toBe(false);
    });

    it('rejects negative bedrooms/bathrooms', () => {
      const result = validatePricingInput(
        {
          serviceType: 'standard',
          sqftValue: 1500,
          bedrooms: -1,
          bathrooms: 2,
          spacesSelected: [],
          addOnsSelected: [],
          frequency: 'one-time',
        },
        config
      );

      expect(result.valid).toBe(false);
    });
  });
});
