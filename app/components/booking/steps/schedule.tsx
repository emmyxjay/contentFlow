import { BookingFormData } from '../wizard';
import { Label } from '@/app/components/ui/label';
import { Input } from '@/app/components/ui/input';
import { Select } from '@/app/components/ui/select';

interface StepScheduleProps {
  formData: BookingFormData;
  updateFormData: (updates: Partial<BookingFormData>) => void;
}

const timeSlots = [
  '08:00',
  '09:00',
  '10:00',
  '11:00',
  '12:00',
  '13:00',
  '14:00',
  '15:00',
  '16:00',
  '17:00',
];

export function StepSchedule({ formData, updateFormData }: StepScheduleProps) {
  const getMinDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  const getMaxDate = () => {
    const maxDate = new Date();
    maxDate.setDate(maxDate.getDate() + 90); // 90 days in advance
    return maxDate.toISOString().split('T')[0];
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          When would you like to be cleaned?
        </h2>
        <p className="text-gray-600 mb-6">
          Pick a date and time that works best for you. We'll arrive within a 2-hour window.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <Label htmlFor="date">Preferred Date</Label>
          <Input
            id="date"
            type="date"
            min={getMinDate()}
            max={getMaxDate()}
            value={formData.scheduledDate}
            onChange={(e) => updateFormData({ scheduledDate: e.target.value })}
            className="mt-2"
          />
          <p className="text-xs text-gray-500 mt-2">
            At least 1 day in advance, up to 90 days out
          </p>
        </div>

        <div>
          <Label htmlFor="time">Preferred Time</Label>
          <Select
            id="time"
            value={formData.scheduledTime}
            onChange={(e) => updateFormData({ scheduledTime: e.target.value })}
            className="mt-2"
          >
            <option value="">Select a time</option>
            {timeSlots.map((time) => (
              <option key={time} value={time}>
                {time}
              </option>
            ))}
          </Select>
          <p className="text-xs text-gray-500 mt-2">
            We'll arrive within 2 hours of this time
          </p>
        </div>
      </div>

      {formData.scheduledDate && formData.scheduledTime && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <p className="text-sm text-green-900">
            ✓ <strong>Scheduled for:</strong> {new Date(formData.scheduledDate).toLocaleDateString('en-US', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}{' '}
            around {formData.scheduledTime}
          </p>
        </div>
      )}

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-sm text-blue-900">
          📞 <strong>Note:</strong> You'll receive confirmation and a phone number to call if you need to reach our team on the day of service.
        </p>
      </div>
    </div>
  );
}
