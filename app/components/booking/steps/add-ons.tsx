import { BookingFormData } from '../wizard';
import { PricingConfig } from '@/lib/pricing/schema';
import { formatCurrency } from '@/lib/utils';

interface StepAddOnsProps {
  formData: BookingFormData;
  updateFormData: (updates: Partial<BookingFormData>) => void;
  config: PricingConfig;
}

export function StepAddOns({ formData, updateFormData, config }: StepAddOnsProps) {
  const toggleAddOn = (addOnId: string) => {
    const updated = formData.addOnsSelected.includes(addOnId)
      ? formData.addOnsSelected.filter((a) => a !== addOnId)
      : [...formData.addOnsSelected, addOnId];
    updateFormData({ addOnsSelected: updated });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Add-ons & Premium Services
        </h2>
        <p className="text-gray-600 mb-6">
          Enhance your cleaning with optional premium add-ons. These are all optional.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {Object.entries(config.addOnFees).map(([addOnId, addOn]) => (
          <button
            key={addOnId}
            onClick={() => toggleAddOn(addOnId)}
            className={`p-4 rounded-lg border-2 transition-all text-left ${
              formData.addOnsSelected.includes(addOnId)
                ? 'border-sky-600 bg-sky-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
            aria-pressed={formData.addOnsSelected.includes(addOnId)}
          >
            <div className="flex items-start justify-between mb-2">
              <h3 className="font-semibold text-gray-900">{addOn.name}</h3>
              <span className="text-sm font-semibold text-sky-600">
                +{formatCurrency(addOn.price)}
              </span>
            </div>
            <p className="text-xs text-gray-600">
              ~{addOn.estimatedMinutes} minutes
            </p>
          </button>
        ))}
      </div>

      {formData.addOnsSelected.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-blue-900">
            ✓ <strong>{formData.addOnsSelected.length} add-on(s) selected</strong>
          </p>
        </div>
      )}

      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
        <p className="text-sm text-gray-700">
          <strong>Popular Add-ons:</strong>
        </p>
        <ul className="text-xs text-gray-600 mt-2 space-y-1">
          <li>• Oven Deep Clean - Perfect for kitchen refresh</li>
          <li>• Inside Fridge - Sanitize and organize</li>
          <li>• Interior Windows - Streak-free shine</li>
          <li>• Pet Hair Removal - Extra thorough pet cleanup</li>
        </ul>
      </div>
    </div>
  );
}
