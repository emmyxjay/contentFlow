import { BookingFormData } from '../wizard';
import { Label } from '@/app/components/ui/label';
import { Input } from '@/app/components/ui/input';

interface StepDetailsProps {
  formData: BookingFormData;
  updateFormData: (updates: Partial<BookingFormData>) => void;
}

export function StepDetails({ formData, updateFormData }: StepDetailsProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Tell us about your home
        </h2>
      </div>

      <div>
        <Label htmlFor="sqft" className="block mb-4">
          Square Footage: <span className="font-bold text-lg text-sky-600">{formData.sqftValue}</span>
        </Label>
        <Input
          id="sqft"
          type="range"
          min="500"
          max="5000"
          step="100"
          value={formData.sqftValue}
          onChange={(e) => updateFormData({ sqftValue: Number(e.target.value) })}
          className="w-full h-3"
        />
        <div className="flex justify-between text-xs text-gray-500 mt-2">
          <span>500 sq ft</span>
          <span>5000+ sq ft</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="bedrooms">Number of Bedrooms</Label>
          <Input
            id="bedrooms"
            type="number"
            min="0"
            max="10"
            value={formData.bedrooms}
            onChange={(e) => updateFormData({ bedrooms: Number(e.target.value) })}
            className="mt-2"
          />
          <p className="text-xs text-gray-500 mt-1">Includes guest rooms</p>
        </div>

        <div>
          <Label htmlFor="bathrooms">Number of Bathrooms</Label>
          <Input
            id="bathrooms"
            type="number"
            min="0"
            max="10"
            value={formData.bathrooms}
            onChange={(e) => updateFormData({ bathrooms: Number(e.target.value) })}
            className="mt-2"
          />
          <p className="text-xs text-gray-500 mt-1">Full and half baths</p>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-sm text-blue-900">
          💡 <strong>Tip:</strong> These details help us calculate the right price and estimate how long the cleaning will take.
        </p>
      </div>
    </div>
  );
}
