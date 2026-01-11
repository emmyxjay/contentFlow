import { BookingFormData } from '../wizard';
import { PricingConfig } from '@/lib/pricing/schema';
import { formatCurrency } from '@/lib/utils';

interface StepSpacesProps {
  formData: BookingFormData;
  updateFormData: (updates: Partial<BookingFormData>) => void;
  config: PricingConfig;
}

const SPACE_ICONS: Record<string, string> = {
  kitchen: '🍽️',
  'living-room': '🛋️',
  dining: '🪑',
  office: '🖥️',
  'guest-room': '🛏️',
  laundry: '👕',
  garage: '🚗',
  balcony: '🌳',
};

export function StepSpaces({ formData, updateFormData, config }: StepSpacesProps) {
  const toggleSpace = (spaceId: string) => {
    const updated = formData.spacesSelected.includes(spaceId)
      ? formData.spacesSelected.filter((s) => s !== spaceId)
      : [...formData.spacesSelected, spaceId];
    updateFormData({ spacesSelected: updated });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Which spaces need cleaning?
        </h2>
        <p className="text-gray-600 mb-6">
          Select all the rooms and areas you want us to clean. This helps us estimate the time needed.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {Object.entries(config.spaceFees).map(([spaceId, fee]) => (
          <button
            key={spaceId}
            onClick={() => toggleSpace(spaceId)}
            className={`p-4 rounded-lg border-2 transition-all text-left ${
              formData.spacesSelected.includes(spaceId)
                ? 'border-sky-600 bg-sky-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
            aria-pressed={formData.spacesSelected.includes(spaceId)}
          >
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xl">{SPACE_ICONS[spaceId] || '📍'}</span>
                  <span className="font-medium text-gray-900 capitalize">
                    {spaceId.replace('-', ' ')}
                  </span>
                </div>
              </div>
              <span className="text-sm font-semibold text-sky-600">
                +{formatCurrency(fee)}
              </span>
            </div>
          </button>
        ))}
      </div>

      {formData.spacesSelected.length === 0 && (
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
          <p className="text-sm text-amber-900">
            ⚠️ <strong>Note:</strong> No spaces selected. Make sure to select at least the main areas of your home.
          </p>
        </div>
      )}

      {formData.spacesSelected.length > 0 && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <p className="text-sm text-green-900">
            ✓ <strong>{formData.spacesSelected.length} space(s) selected</strong>
          </p>
        </div>
      )}
    </div>
  );
}
