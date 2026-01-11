import { BookingFormData } from '../wizard';

interface StepFrequencyProps {
  formData: BookingFormData;
  updateFormData: (updates: Partial<BookingFormData>) => void;
}

const frequencies = [
  {
    id: 'one-time',
    label: 'One-Time Cleaning',
    description: 'Single booking - no recurring charges',
    discount: 'No discount',
    icon: '🧹',
  },
  {
    id: 'weekly',
    label: 'Weekly Cleaning',
    description: 'Every week for ongoing maintenance',
    discount: '15% discount',
    icon: '📅',
  },
  {
    id: 'biweekly',
    label: 'Biweekly Cleaning',
    description: 'Every two weeks - great balance',
    discount: '10% discount',
    icon: '📆',
  },
  {
    id: 'monthly',
    label: 'Monthly Cleaning',
    description: 'Once a month for light maintenance',
    discount: '5% discount',
    icon: '🗓️',
  },
];

export function StepFrequency({ formData, updateFormData }: StepFrequencyProps) {
  const handleSelect = (frequencyId: string) => {
    updateFormData({
      frequency: frequencyId as 'one-time' | 'weekly' | 'biweekly' | 'monthly',
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          How often do you need cleaning?
        </h2>
        <p className="text-gray-600 mb-6">
          Recurring cleanings get discounts. You can change or cancel anytime.
        </p>
      </div>

      <div className="space-y-3">
        {frequencies.map((freq) => (
          <button
            key={freq.id}
            onClick={() => handleSelect(freq.id)}
            className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
              formData.frequency === freq.id
                ? 'border-sky-600 bg-sky-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
            aria-pressed={formData.frequency === freq.id}
          >
            <div className="flex items-start gap-4">
              <span className="text-3xl">{freq.icon}</span>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900">{freq.label}</h3>
                <p className="text-sm text-gray-600">{freq.description}</p>
                <p className="text-sm font-medium text-green-600 mt-1">
                  {freq.discount}
                </p>
              </div>
            </div>
          </button>
        ))}
      </div>

      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <p className="text-sm text-green-900">
          💚 <strong>Money Saving Tip:</strong> Switch to weekly cleaning to save up to 15% on each booking!
        </p>
      </div>
    </div>
  );
}
