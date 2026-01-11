import { z } from 'zod';

export const SqftTierSchema = z.object({
  min: z.number().min(0),
  max: z.number().min(0),
  basePrice: z.number().min(0),
});

export const ServiceTypeSchema = z.object({
  multiplier: z.number().min(0.5).max(2),
  name: z.string(),
  description: z.string().optional(),
});

export const PricingConfigSchema = z.object({
  serviceTypes: z.record(
    z.enum(['standard', 'deep', 'move-out']),
    ServiceTypeSchema
  ),
  sqftTiers: z.array(SqftTierSchema).min(1),
  bedroomFee: z.number().min(0),
  bathroomFee: z.number().min(0),
  spaceFees: z.record(z.string(), z.number().min(0)),
  addOnFees: z.record(z.string(), z.object({
    name: z.string(),
    price: z.number().min(0),
    estimatedMinutes: z.number().min(0),
  })),
  frequencyDiscounts: z.object({
    'one-time': z.number().min(0).max(1),
    'weekly': z.number().min(0).max(1),
    'biweekly': z.number().min(0).max(1),
    'monthly': z.number().min(0).max(1),
  }),
  minCharge: z.number().min(0),
  travelFee: z.number().min(0),
  estimationTimeRules: z.object({
    baseMinutes: z.number().min(0),
    minutesPerSquareFoot: z.number().min(0),
    minutesPerBedroom: z.number().min(0),
    minutesPerBathroom: z.number().min(0),
  }),
});

export type PricingConfig = z.infer<typeof PricingConfigSchema>;
export type ServiceType = z.infer<typeof ServiceTypeSchema>;
export type SqftTier = z.infer<typeof SqftTierSchema>;

export const DEFAULT_PRICING_CONFIG: PricingConfig = {
  serviceTypes: {
    standard: {
      multiplier: 1,
      name: 'Standard Cleaning',
      description: 'Regular maintenance cleaning',
    },
    deep: {
      multiplier: 1.5,
      name: 'Deep Cleaning',
      description: 'Thorough, detailed cleaning',
    },
    'move-out': {
      multiplier: 1.8,
      name: 'Move-Out Cleaning',
      description: 'Complete move-out cleaning',
    },
  },
  sqftTiers: [
    { min: 0, max: 1000, basePrice: 150 },
    { min: 1001, max: 2000, basePrice: 250 },
    { min: 2001, max: 3000, basePrice: 350 },
    { min: 3001, max: 5000, basePrice: 500 },
    { min: 5001, max: 999999, basePrice: 700 },
  ],
  bedroomFee: 30,
  bathroomFee: 25,
  spaceFees: {
    kitchen: 40,
    'living-room': 35,
    dining: 30,
    office: 30,
    'guest-room': 30,
    laundry: 25,
    garage: 50,
    balcony: 20,
  },
  addOnFees: {
    inside_fridge: { name: 'Inside Fridge', price: 30, estimatedMinutes: 20 },
    oven: { name: 'Oven Deep Clean', price: 40, estimatedMinutes: 30 },
    windows_interior: { name: 'Interior Windows', price: 35, estimatedMinutes: 25 },
    windows_exterior: { name: 'Exterior Windows', price: 50, estimatedMinutes: 35 },
    cabinets: { name: 'Cabinet Interiors', price: 45, estimatedMinutes: 30 },
    baseboards: { name: 'Baseboards', price: 25, estimatedMinutes: 20 },
    laundry: { name: 'Laundry Service', price: 30, estimatedMinutes: 25 },
    pet_hair: { name: 'Pet Hair Removal', price: 35, estimatedMinutes: 25 },
    blinds: { name: 'Blinds Cleaning', price: 30, estimatedMinutes: 20 },
    carpet_spot_clean: { name: 'Carpet Spot Cleaning', price: 20, estimatedMinutes: 15 },
  },
  frequencyDiscounts: {
    'one-time': 1,
    'weekly': 0.85,
    'biweekly': 0.9,
    'monthly': 0.95,
  },
  minCharge: 100,
  travelFee: 15,
  estimationTimeRules: {
    baseMinutes: 30,
    minutesPerSquareFoot: 0.03,
    minutesPerBedroom: 20,
    minutesPerBathroom: 15,
  },
};
