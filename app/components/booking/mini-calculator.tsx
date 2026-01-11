'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/app/components/ui/button';
import { Label } from '@/app/components/ui/label';
import { Input } from '@/app/components/ui/input';
import { Select } from '@/app/components/ui/select';
import { formatCurrency } from '@/lib/utils';
import { DEFAULT_PRICING_CONFIG } from '@/lib/pricing/schema';
import {
  calculatePrice,
  calculateEstimatedDuration,
  validatePricingInput,
} from '@/lib/pricing/calculator';

export function MiniPricingCalculator() {
  const [serviceType, setServiceType] = useState<'standard' | 'deep' | 'move-out'>(
    'standard'
  );
  const [sqft, setSqft] = useState(1500);
  const [bedrooms, setBedrooms] = useState(3);
  const [bathrooms, setBathrooms] = useState(2);
  const [frequency, setFrequency] = useState<'one-time' | 'weekly' | 'biweekly' | 'monthly'>(
    'one-time'
  );

  const config = DEFAULT_PRICING_CONFIG;

  const pricing = calculatePrice(
    {
      serviceType,
      sqftValue: sqft,
      bedrooms,
      bathrooms,
      spacesSelected: ['kitchen', 'living-room', 'dining'],
      addOnsSelected: [],
      frequency,
    },
    config
  );

  const duration = calculateEstimatedDuration(
    {
      serviceType,
      sqftValue: sqft,
      bedrooms,
      bathrooms,
      spacesSelected: ['kitchen', 'living-room', 'dining'],
      addOnsSelected: [],
      frequency,
    },
    config
  );

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="grid md:grid-cols-2 gap-6">
        {/* Inputs */}
        <div className="space-y-4">
          <div>
            <Label htmlFor="service" className="block mb-2">
              Service Type
            </Label>
            <Select
              id="service"
              value={serviceType}
              onChange={(e) =>
                setServiceType(
                  e.target.value as 'standard' | 'deep' | 'move-out'
                )
              }
            >
              <option value="standard">Standard Cleaning</option>
              <option value="deep">Deep Cleaning</option>
              <option value="move-out">Move-Out Cleaning</option>
            </Select>
          </div>

          <div>
            <Label htmlFor="sqft" className="block mb-2">
              Square Footage: {sqft}
            </Label>
            <Input
              id="sqft"
              type="range"
              min="500"
              max="5000"
              step="100"
              value={sqft}
              onChange={(e) => setSqft(Number(e.target.value))}
              className="h-2"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="bedrooms" className="block mb-2">
                Bedrooms
              </Label>
              <Input
                id="bedrooms"
                type="number"
                min="0"
                max="10"
                value={bedrooms}
                onChange={(e) => setBedrooms(Number(e.target.value))}
              />
            </div>

            <div>
              <Label htmlFor="bathrooms" className="block mb-2">
                Bathrooms
              </Label>
              <Input
                id="bathrooms"
                type="number"
                min="0"
                max="10"
                value={bathrooms}
                onChange={(e) => setBathrooms(Number(e.target.value))}
              />
            </div>
          </div>

          <div>
            <Label htmlFor="frequency" className="block mb-2">
              Frequency
            </Label>
            <Select
              id="frequency"
              value={frequency}
              onChange={(e) =>
                setFrequency(
                  e.target.value as 'one-time' | 'weekly' | 'biweekly' | 'monthly'
                )
              }
            >
              <option value="one-time">One-Time</option>
              <option value="weekly">Weekly (-15%)</option>
              <option value="biweekly">Biweekly (-10%)</option>
              <option value="monthly">Monthly (-5%)</option>
            </Select>
          </div>
        </div>

        {/* Summary */}
        <div className="bg-sky-50 rounded-lg p-4 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="border-b border-sky-200 pb-4">
              <p className="text-sm text-gray-600 mb-2">Price Breakdown</p>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span>Base:</span>
                  <span>{formatCurrency(pricing.basePrice)}</span>
                </div>
                {pricing.bedroomAdjustment > 0 && (
                  <div className="flex justify-between">
                    <span>Bedrooms:</span>
                    <span>+{formatCurrency(pricing.bedroomAdjustment)}</span>
                  </div>
                )}
                {pricing.bathroomAdjustment > 0 && (
                  <div className="flex justify-between">
                    <span>Bathrooms:</span>
                    <span>+{formatCurrency(pricing.bathroomAdjustment)}</span>
                  </div>
                )}
                {pricing.spaceFees > 0 && (
                  <div className="flex justify-between">
                    <span>Spaces:</span>
                    <span>+{formatCurrency(pricing.spaceFees)}</span>
                  </div>
                )}
                {pricing.travelFee > 0 && (
                  <div className="flex justify-between">
                    <span>Travel Fee:</span>
                    <span>+{formatCurrency(pricing.travelFee)}</span>
                  </div>
                )}
                {pricing.frequencyDiscount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount:</span>
                    <span>-{formatCurrency(pricing.frequencyDiscount)}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-lg font-bold">
                <span>Total:</span>
                <span className="text-sky-600">{formatCurrency(pricing.total)}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span>Est. Duration:</span>
                <span>{Math.ceil(duration / 60)} hours</span>
              </div>
            </div>
          </div>

          <Button asChild className="w-full btn-primary mt-4">
            <Link href="/book">Build Full Booking</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
