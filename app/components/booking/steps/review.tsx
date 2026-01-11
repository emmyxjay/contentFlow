'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/app/components/ui/button';
import { Card, CardContent } from '@/app/components/ui/card';
import { BookingFormData } from '../wizard';
import { PricingBreakdown } from '@/lib/pricing/calculator';
import { formatCurrency, formatDateTime, calculateMinutesToHours } from '@/lib/utils';
import { Check } from 'lucide-react';

interface StepReviewProps {
  formData: BookingFormData;
  pricing: PricingBreakdown;
  estimatedDuration: number;
}

export function StepReview({ formData, pricing, estimatedDuration }: StepReviewProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch('/api/bookings/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          priceTotal: pricing.total,
          priceBreakdown: pricing,
          estimatedDurationMinutes: estimatedDuration,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to create booking');
      }

      const data = await response.json();
      router.push(`/book/confirmation?id=${data.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      setIsSubmitting(false);
    }
  };

  const scheduledDateTime = new Date(`${formData.scheduledDate}T${formData.scheduledTime}`);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Review Your Booking
        </h2>
        <p className="text-gray-600">
          Check all the details below before confirming your booking.
        </p>
      </div>

      {/* Service Summary */}
      <Card>
        <CardContent className="pt-6 space-y-4">
          <h3 className="font-semibold text-gray-900">Service Details</h3>

          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Service Type:</span>
              <span className="font-medium text-gray-900 capitalize">
                {formData.serviceType.replace('-', ' ')} Cleaning
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Square Footage:</span>
              <span className="font-medium text-gray-900">{formData.sqftValue} sq ft</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Bedrooms / Bathrooms:</span>
              <span className="font-medium text-gray-900">
                {formData.bedrooms} / {formData.bathrooms}
              </span>
            </div>

            {formData.spacesSelected.length > 0 && (
              <div className="flex justify-between">
                <span className="text-gray-600">Spaces:</span>
                <span className="font-medium text-gray-900">
                  {formData.spacesSelected.length} selected
                </span>
              </div>
            )}

            {formData.addOnsSelected.length > 0 && (
              <div className="flex justify-between">
                <span className="text-gray-600">Add-ons:</span>
                <span className="font-medium text-gray-900">
                  {formData.addOnsSelected.length} selected
                </span>
              </div>
            )}

            <div className="flex justify-between">
              <span className="text-gray-600">Frequency:</span>
              <span className="font-medium text-gray-900 capitalize">
                {formData.frequency.replace('-', ' ')}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-600">Est. Duration:</span>
              <span className="font-medium text-gray-900">
                {calculateMinutesToHours(estimatedDuration)}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Scheduling Summary */}
      <Card>
        <CardContent className="pt-6 space-y-4">
          <h3 className="font-semibold text-gray-900">Scheduled Date & Time</h3>

          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Date:</span>
              <span className="font-medium text-gray-900">
                {scheduledDateTime.toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Time:</span>
              <span className="font-medium text-gray-900">
                {formData.scheduledTime} (±2 hour window)
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Contact Summary */}
      <Card>
        <CardContent className="pt-6 space-y-4">
          <h3 className="font-semibold text-gray-900">Contact Information</h3>

          <div className="space-y-2 text-sm">
            <div>
              <p className="text-gray-600">Name:</p>
              <p className="font-medium text-gray-900">{formData.customerName}</p>
            </div>
            <div>
              <p className="text-gray-600">Email:</p>
              <p className="font-medium text-gray-900">{formData.email}</p>
            </div>
            <div>
              <p className="text-gray-600">Phone:</p>
              <p className="font-medium text-gray-900">{formData.phone}</p>
            </div>
            <div>
              <p className="text-gray-600">Address:</p>
              <p className="font-medium text-gray-900">
                {formData.address}
                <br />
                {formData.city}, {formData.state} {formData.zipCode}
              </p>
            </div>
            {formData.accessNotes && (
              <div>
                <p className="text-gray-600">Access Notes:</p>
                <p className="font-medium text-gray-900">{formData.accessNotes}</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Pricing Summary */}
      <Card className="bg-sky-50 border-sky-200">
        <CardContent className="pt-6 space-y-3">
          <h3 className="font-semibold text-gray-900">Pricing Summary</h3>

          <div className="space-y-2 text-sm border-b border-sky-200 pb-3">
            <div className="flex justify-between">
              <span className="text-gray-700">Base Price:</span>
              <span className="font-medium">{formatCurrency(pricing.basePrice)}</span>
            </div>

            {pricing.bedroomAdjustment > 0 && (
              <div className="flex justify-between">
                <span className="text-gray-700">Bedrooms:</span>
                <span className="font-medium">+{formatCurrency(pricing.bedroomAdjustment)}</span>
              </div>
            )}

            {pricing.bathroomAdjustment > 0 && (
              <div className="flex justify-between">
                <span className="text-gray-700">Bathrooms:</span>
                <span className="font-medium">+{formatCurrency(pricing.bathroomAdjustment)}</span>
              </div>
            )}

            {pricing.spaceFees > 0 && (
              <div className="flex justify-between">
                <span className="text-gray-700">Spaces:</span>
                <span className="font-medium">+{formatCurrency(pricing.spaceFees)}</span>
              </div>
            )}

            {pricing.addOnFees > 0 && (
              <div className="flex justify-between">
                <span className="text-gray-700">Add-ons:</span>
                <span className="font-medium">+{formatCurrency(pricing.addOnFees)}</span>
              </div>
            )}

            {pricing.travelFee > 0 && (
              <div className="flex justify-between">
                <span className="text-gray-700">Travel Fee:</span>
                <span className="font-medium">+{formatCurrency(pricing.travelFee)}</span>
              </div>
            )}

            {pricing.frequencyDiscount > 0 && (
              <div className="flex justify-between text-green-600">
                <span>Discount:</span>
                <span className="font-medium">-{formatCurrency(pricing.frequencyDiscount)}</span>
              </div>
            )}
          </div>

          <div className="flex justify-between items-center">
            <span className="font-bold text-gray-900">Total:</span>
            <span className="text-3xl font-bold text-sky-600">
              {formatCurrency(pricing.total)}
            </span>
          </div>

          <p className="text-xs text-gray-600">
            A confirmation email will be sent to {formData.email}
          </p>
        </CardContent>
      </Card>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-sm text-red-900">
            <strong>Error:</strong> {error}
          </p>
        </div>
      )}

      {/* Terms */}
      <div className="bg-gray-50 rounded-lg p-4">
        <p className="text-xs text-gray-600">
          By clicking "Confirm & Book", you agree to our terms of service. You'll receive a confirmation email shortly. You can reschedule for free up to 48 hours before your service.
        </p>
      </div>

      {/* Submit Button */}
      <Button
        onClick={handleSubmit}
        disabled={isSubmitting}
        className="w-full btn-primary py-3 text-lg font-semibold"
      >
        {isSubmitting ? (
          <>
            <span className="animate-spin mr-2">⏳</span>
            Creating Booking...
          </>
        ) : (
          <>
            <Check className="w-5 h-5 mr-2" />
            Confirm & Book Now
          </>
        )}
      </Button>
    </div>
  );
}
