import { BookingFormData } from '../wizard';
import { Label } from '@/app/components/ui/label';
import { Input } from '@/app/components/ui/input';
import { Textarea } from '@/app/components/ui/textarea';

interface StepContactProps {
  formData: BookingFormData;
  updateFormData: (updates: Partial<BookingFormData>) => void;
}

export function StepContact({ formData, updateFormData }: StepContactProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Contact & Address Information
        </h2>
        <p className="text-gray-600 mb-6">
          We need this information to reach you and arrive at the right place.
        </p>
      </div>

      {/* Name */}
      <div>
        <Label htmlFor="name">Full Name *</Label>
        <Input
          id="name"
          type="text"
          placeholder="John Doe"
          value={formData.customerName}
          onChange={(e) => updateFormData({ customerName: e.target.value })}
          className="mt-2"
        />
      </div>

      {/* Email & Phone */}
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="email">Email Address *</Label>
          <Input
            id="email"
            type="email"
            placeholder="john@example.com"
            value={formData.email}
            onChange={(e) => updateFormData({ email: e.target.value })}
            className="mt-2"
          />
        </div>

        <div>
          <Label htmlFor="phone">Phone Number *</Label>
          <Input
            id="phone"
            type="tel"
            placeholder="(555) 123-4567"
            value={formData.phone}
            onChange={(e) => updateFormData({ phone: e.target.value })}
            className="mt-2"
          />
        </div>
      </div>

      {/* Address */}
      <div>
        <Label htmlFor="address">Street Address *</Label>
        <Input
          id="address"
          type="text"
          placeholder="123 Main Street"
          value={formData.address}
          onChange={(e) => updateFormData({ address: e.target.value })}
          className="mt-2"
        />
      </div>

      {/* City, State, ZIP */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="col-span-2 md:col-span-1">
          <Label htmlFor="city">City *</Label>
          <Input
            id="city"
            type="text"
            placeholder="New York"
            value={formData.city}
            onChange={(e) => updateFormData({ city: e.target.value })}
            className="mt-2"
          />
        </div>

        <div>
          <Label htmlFor="state">State *</Label>
          <Input
            id="state"
            type="text"
            placeholder="NY"
            maxLength={2}
            value={formData.state}
            onChange={(e) => updateFormData({ state: e.target.value.toUpperCase() })}
            className="mt-2"
          />
        </div>

        <div>
          <Label htmlFor="zip">ZIP Code *</Label>
          <Input
            id="zip"
            type="text"
            placeholder="10001"
            value={formData.zipCode}
            onChange={(e) => updateFormData({ zipCode: e.target.value })}
            className="mt-2"
          />
        </div>
      </div>

      {/* Access Notes */}
      <div>
        <Label htmlFor="notes">Access Notes (Optional)</Label>
        <Textarea
          id="notes"
          placeholder="E.g., Gate code, lockbox location, pets to be aware of, etc."
          value={formData.accessNotes}
          onChange={(e) => updateFormData({ accessNotes: e.target.value })}
          className="mt-2"
        />
        <p className="text-xs text-gray-500 mt-1">
          Help our team access your home smoothly
        </p>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-sm text-blue-900">
          🔒 <strong>Privacy:</strong> Your information is encrypted and only shared with your assigned cleaning team.
        </p>
      </div>
    </div>
  );
}
