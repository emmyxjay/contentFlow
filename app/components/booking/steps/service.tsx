import { BookingFormData } from '../wizard';
import { Card } from '@/app/components/ui/card';

interface StepServiceProps {
  formData: BookingFormData;
  updateFormData: (updates: Partial<BookingFormData>) => void;
}

const services = [
  {
    id: 'standard',
    name: 'Standard Cleaning',
    description: 'Regular maintenance cleaning',
    details: [
      'Dusting all surfaces',
      'Vacuuming floors',
      'Mopping hard floors',
      'Bathroom cleaning',
      'Kitchen counters',
    ],
    multiplier: '1x',
  },
  {
    id: 'deep',
    name: 'Deep Cleaning',
    description: 'Thorough, detailed cleaning',
    details: [
      'Everything in Standard, plus:',
      'Inside cabinets',
      'Baseboards & trim',
      'Window sills',
      'Under furniture',
    ],
    multiplier: '1.5x',
  },
  {
    id: 'move-out',
    name: 'Move-Out Cleaning',
    description: 'Complete move-out ready cleaning',
    details: [
      'Everything in Deep, plus:',
      'Wall cleaning',
      'Light fixture cleaning',
      'Door frames',
      'All closets cleaned',
    ],
    multiplier: '1.8x',
  },
];

export function StepService({ formData, updateFormData }: StepServiceProps) {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          What service do you need?
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {services.map((service) => (
          <Card
            key={service.id}
            className={`p-4 cursor-pointer transition-all ${
              formData.serviceType === service.id
                ? 'ring-2 ring-sky-600 bg-sky-50'
                : 'hover:border-sky-300'
            }`}
            onClick={() => updateFormData({ serviceType: service.id as any })}
            role="radio"
            aria-checked={formData.serviceType === service.id}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                updateFormData({ serviceType: service.id as any });
              }
            }}
          >
            <div className="mb-3">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-semibold text-gray-900">{service.name}</h3>
                <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded">
                  {service.multiplier}
                </span>
              </div>
              <p className="text-sm text-gray-600">{service.description}</p>
            </div>

            <ul className="space-y-1 text-xs text-gray-700">
              {service.details.map((detail, idx) => (
                <li key={idx} className="flex gap-2">
                  <span className="text-sky-600 flex-shrink-0">•</span>
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </div>
  );
}
