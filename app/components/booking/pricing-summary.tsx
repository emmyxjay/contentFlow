'use client';

import { Button } from '@/app/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { PricingBreakdown } from '@/lib/pricing/calculator';
import { BookingFormData } from './wizard';
import { formatCurrency, calculateMinutesToHours } from '@/lib/utils';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

interface PricingSummaryProps {
  formData: BookingFormData;
  pricing: PricingBreakdown;
  estimatedDuration: number;
  currentStep: number;
  canViewReview: boolean;
  onReviewClick: () => void;
}

export function PricingSummary({
  formData,
  pricing,
  estimatedDuration,
  currentStep,
  canViewReview,
  onReviewClick,
}: PricingSummaryProps) {
  const [expandBreakdown, setExpandBreakdown] = useState(false);

  return (
    <Card className="overflow-hidden">
      <CardHeader className="bg-sky-50 border-b">
        <CardTitle className="text-lg">Price Summary</CardTitle>
      </CardHeader>

      <CardContent className="p-6 space-y-4">
        {/* Service Type */}
        <div>
          <p className="text-sm text-gray-600 mb-1">Service Type</p>
          <p className="font-semibold text-gray-900 capitalize">
            {formData.serviceType.replace('-', ' ')} Cleaning
          </p>
        </div>

        {/* Home Details */}
        <div className="pt-2 border-t">
          <p className="text-sm text-gray-600 mb-2">Home Details</p>
          <div className="space-y-1 text-sm text-gray-700">
            <p>{formData.sqftValue} sq ft</p>
            <p>
              {formData.bedrooms} bed{formData.bedrooms !== 1 ? 's' : ''}, {formData.bathrooms} bath
              {formData.bathrooms !== 1 ? 's' : ''}
            </p>
          </div>
        </div>

        {/* Spaces and Add-ons */}
        {(formData.spacesSelected.length > 0 || formData.addOnsSelected.length > 0) && (
          <div className="pt-2 border-t">
            <p className="text-sm text-gray-600 mb-2">Selections</p>
            <div className="space-y-1 text-sm text-gray-700">
              {formData.spacesSelected.length > 0 && (
                <p>{formData.spacesSelected.length} space(s) selected</p>
              )}
              {formData.addOnsSelected.length > 0 && (
                <p>{formData.addOnsSelected.length} add-on(s) selected</p>
              )}
            </div>
          </div>
        )}

        {/* Frequency */}
        <div className="pt-2 border-t">
          <p className="text-sm text-gray-600 mb-1">Frequency</p>
          <p className="font-semibold text-gray-900 capitalize">
            {formData.frequency.replace('-', ' ')}
          </p>
        </div>

        {/* Pricing Breakdown */}
        <div className="pt-4 border-t">
          <button
            onClick={() => setExpandBreakdown(!expandBreakdown)}
            className="w-full flex items-center justify-between text-sm font-medium text-gray-900 hover:text-sky-600"
          >
            <span>Price Breakdown</span>
            {expandBreakdown ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </button>

          {expandBreakdown && (
            <div className="mt-3 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Base Price:</span>
                <span className="text-gray-900 font-medium">
                  {formatCurrency(pricing.basePrice)}
                </span>
              </div>

              {pricing.bedroomAdjustment > 0 && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Bedrooms:</span>
                  <span className="text-gray-900">+{formatCurrency(pricing.bedroomAdjustment)}</span>
                </div>
              )}

              {pricing.bathroomAdjustment > 0 && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Bathrooms:</span>
                  <span className="text-gray-900">+{formatCurrency(pricing.bathroomAdjustment)}</span>
                </div>
              )}

              {pricing.spaceFees > 0 && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Spaces:</span>
                  <span className="text-gray-900">+{formatCurrency(pricing.spaceFees)}</span>
                </div>
              )}

              {pricing.addOnFees > 0 && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Add-ons:</span>
                  <span className="text-gray-900">+{formatCurrency(pricing.addOnFees)}</span>
                </div>
              )}

              {pricing.travelFee > 0 && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Travel Fee:</span>
                  <span className="text-gray-900">+{formatCurrency(pricing.travelFee)}</span>
                </div>
              )}

              {pricing.frequencyDiscount > 0 && (
                <div className="flex justify-between border-t pt-2">
                  <span className="text-green-600 font-medium">Discount:</span>
                  <span className="text-green-600 font-medium">
                    -{formatCurrency(pricing.frequencyDiscount)}
                  </span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Total */}
        <div className="pt-4 border-t bg-sky-50 -mx-6 -mb-6 px-6 py-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-lg font-bold text-gray-900">Total</span>
            <span className="text-2xl font-bold text-sky-600">
              {formatCurrency(pricing.total)}
            </span>
          </div>

          <p className="text-xs text-gray-600">
            Est. Duration: {calculateMinutesToHours(estimatedDuration)}
          </p>
        </div>

        {/* Action Button */}
        {canViewReview && (
          <Button onClick={onReviewClick} className="w-full btn-primary">
            Review & Pay
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
