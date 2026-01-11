import { PricingConfig } from './schema';

export interface PricingBreakdown {
  basePrice: number;
  bedroomAdjustment: number;
  bathroomAdjustment: number;
  spaceFees: number;
  addOnFees: number;
  frequencyDiscount: number;
  travelFee: number;
  subtotal: number;
  total: number;
}

export interface PricingInput {
  serviceType: 'standard' | 'deep' | 'move-out';
  sqftValue: number;
  bedrooms: number;
  bathrooms: number;
  spacesSelected: string[];
  addOnsSelected: string[];
  frequency: 'one-time' | 'weekly' | 'biweekly' | 'monthly';
}

/**
 * Calculate the estimated duration in minutes based on service details
 */
export function calculateEstimatedDuration(
  input: PricingInput,
  config: PricingConfig
): number {
  const rules = config.estimationTimeRules;

  let duration = rules.baseMinutes;
  duration += input.sqftValue * rules.minutesPerSquareFoot;
  duration += input.bedrooms * rules.minutesPerBedroom;
  duration += input.bathrooms * rules.minutesPerBathroom;

  // Add time for add-ons
  for (const addOnId of input.addOnsSelected) {
    const addOn = config.addOnFees[addOnId];
    if (addOn) {
      duration += addOn.estimatedMinutes;
    }
  }

  return Math.ceil(duration);
}

/**
 * Calculate the complete pricing breakdown
 */
export function calculatePrice(
  input: PricingInput,
  config: PricingConfig
): PricingBreakdown {
  // Find the appropriate sqft tier
  const tier = config.sqftTiers.find(
    (t) => input.sqftValue >= t.min && input.sqftValue <= t.max
  );

  if (!tier) {
    throw new Error(`No pricing tier found for ${input.sqftValue} sqft`);
  }

  // Get service type multiplier
  const serviceTypeConfig = config.serviceTypes[input.serviceType];
  if (!serviceTypeConfig) {
    throw new Error(`Invalid service type: ${input.serviceType}`);
  }

  // Calculate base price with service type multiplier
  const basePrice = tier.basePrice * serviceTypeConfig.multiplier;

  // Bedroom and bathroom adjustments
  const bedroomAdjustment = input.bedrooms * config.bedroomFee;
  const bathroomAdjustment = input.bathrooms * config.bathroomFee;

  // Space fees
  let spaceFees = 0;
  for (const spaceId of input.spacesSelected) {
    spaceFees += config.spaceFees[spaceId] || 0;
  }

  // Add-on fees
  let addOnFees = 0;
  for (const addOnId of input.addOnsSelected) {
    const addOn = config.addOnFees[addOnId];
    if (addOn) {
      addOnFees += addOn.price;
    }
  }

  // Calculate subtotal before discounts
  const subtotal = basePrice + bedroomAdjustment + bathroomAdjustment + spaceFees + addOnFees + config.travelFee;

  // Apply frequency discount
  const discountMultiplier = config.frequencyDiscounts[input.frequency] || 1;
  const frequencyDiscount = subtotal * (1 - discountMultiplier);

  // Final total (before applying minimum charge)
  let total = subtotal - frequencyDiscount;

  // Apply minimum charge
  if (total < config.minCharge) {
    total = config.minCharge;
  }

  return {
    basePrice,
    bedroomAdjustment,
    bathroomAdjustment,
    spaceFees,
    addOnFees,
    frequencyDiscount,
    travelFee: config.travelFee,
    subtotal,
    total,
  };
}

/**
 * Validate that pricing can be calculated for the given input
 */
export function validatePricingInput(
  input: PricingInput,
  config: PricingConfig
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (!config.serviceTypes[input.serviceType]) {
    errors.push('Invalid service type');
  }

  if (!config.sqftTiers.some((t) => input.sqftValue >= t.min && input.sqftValue <= t.max)) {
    errors.push('Square footage out of valid range');
  }

  if (input.bedrooms < 0 || input.bathrooms < 0) {
    errors.push('Bedrooms and bathrooms must be non-negative');
  }

  for (const spaceId of input.spacesSelected) {
    if (!(spaceId in config.spaceFees)) {
      errors.push(`Invalid space: ${spaceId}`);
    }
  }

  for (const addOnId of input.addOnsSelected) {
    if (!(addOnId in config.addOnFees)) {
      errors.push(`Invalid add-on: ${addOnId}`);
    }
  }

  if (!config.frequencyDiscounts[input.frequency]) {
    errors.push('Invalid frequency');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}
