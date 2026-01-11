'use client';

import { useState } from 'react';
import { Button } from '@/app/components/ui/button';
import { Card } from '@/app/components/ui/card';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { StepService } from './steps/service';
import { StepDetails } from './steps/details';
import { StepSpaces } from './steps/spaces';
import { StepAddOns } from './steps/add-ons';
import { StepFrequency } from './steps/frequency';
import { StepSchedule } from './steps/schedule';
import { StepContact } from './steps/contact';
import { StepReview } from './steps/review';
import { PricingSummary } from './pricing-summary';
import { DEFAULT_PRICING_CONFIG } from '@/lib/pricing/schema';
import {
  calculatePrice,
  calculateEstimatedDuration,
} from '@/lib/pricing/calculator';

export interface BookingFormData {
  // Step 1: Service
  serviceType: 'standard' | 'deep' | 'move-out';

  // Step 2: Home Details
  sqftValue: number;
  bedrooms: number;
  bathrooms: number;

  // Step 3: Spaces
  spacesSelected: string[];

  // Step 4: Add-ons
  addOnsSelected: string[];

  // Step 5: Frequency
  frequency: 'one-time' | 'weekly' | 'biweekly' | 'monthly';

  // Step 6: Schedule
  scheduledDate: string;
  scheduledTime: string;

  // Step 7: Contact
  customerName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  accessNotes: string;
}

const STEPS = [
  { id: 1, name: 'Service', label: 'Choose Service' },
  { id: 2, name: 'Details', label: 'Home Details' },
  { id: 3, name: 'Spaces', label: 'Spaces to Clean' },
  { id: 4, name: 'AddOns', label: 'Add-ons' },
  { id: 5, name: 'Frequency', label: 'Frequency' },
  { id: 6, name: 'Schedule', label: 'Schedule' },
  { id: 7, name: 'Contact', label: 'Contact Info' },
  { id: 8, name: 'Review', label: 'Review & Pay' },
];

export function BookingWizard() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<BookingFormData>({
    serviceType: 'standard',
    sqftValue: 1500,
    bedrooms: 3,
    bathrooms: 2,
    spacesSelected: [],
    addOnsSelected: [],
    frequency: 'one-time',
    scheduledDate: '',
    scheduledTime: '09:00',
    customerName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    accessNotes: '',
  });

  const config = DEFAULT_PRICING_CONFIG;

  const pricing = calculatePrice(
    {
      serviceType: formData.serviceType,
      sqftValue: formData.sqftValue,
      bedrooms: formData.bedrooms,
      bathrooms: formData.bathrooms,
      spacesSelected: formData.spacesSelected,
      addOnsSelected: formData.addOnsSelected,
      frequency: formData.frequency,
    },
    config
  );

  const estimatedDuration = calculateEstimatedDuration(
    {
      serviceType: formData.serviceType,
      sqftValue: formData.sqftValue,
      bedrooms: formData.bedrooms,
      bathrooms: formData.bathrooms,
      spacesSelected: formData.spacesSelected,
      addOnsSelected: formData.addOnsSelected,
      frequency: formData.frequency,
    },
    config
  );

  const updateFormData = (updates: Partial<BookingFormData>) => {
    setFormData((prev) => ({ ...prev, ...updates }));
  };

  const goToStep = (step: number) => {
    if (step >= 1 && step <= STEPS.length) {
      setCurrentStep(step);
      // Scroll to top
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const canProceed = (): boolean => {
    switch (currentStep) {
      case 1:
        return !!formData.serviceType;
      case 2:
        return formData.sqftValue > 0 && formData.bedrooms >= 0 && formData.bathrooms >= 0;
      case 3:
        return true; // Spaces are optional
      case 4:
        return true; // Add-ons are optional
      case 5:
        return !!formData.frequency;
      case 6:
        return !!formData.scheduledDate && !!formData.scheduledTime;
      case 7:
        return !!(
          formData.customerName &&
          formData.email &&
          formData.phone &&
          formData.address &&
          formData.city &&
          formData.state &&
          formData.zipCode
        );
      case 8:
        return true;
      default:
        return false;
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <StepService
            formData={formData}
            updateFormData={updateFormData}
          />
        );
      case 2:
        return (
          <StepDetails
            formData={formData}
            updateFormData={updateFormData}
          />
        );
      case 3:
        return (
          <StepSpaces
            formData={formData}
            updateFormData={updateFormData}
            config={config}
          />
        );
      case 4:
        return (
          <StepAddOns
            formData={formData}
            updateFormData={updateFormData}
            config={config}
          />
        );
      case 5:
        return (
          <StepFrequency
            formData={formData}
            updateFormData={updateFormData}
          />
        );
      case 6:
        return (
          <StepSchedule
            formData={formData}
            updateFormData={updateFormData}
          />
        );
      case 7:
        return (
          <StepContact
            formData={formData}
            updateFormData={updateFormData}
          />
        );
      case 8:
        return (
          <StepReview
            formData={formData}
            pricing={pricing}
            estimatedDuration={estimatedDuration}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="py-12 px-4">
      <div className="container max-w-6xl">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Progress Indicator */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <h1 className="text-3xl font-bold text-gray-900">
                  Step {currentStep} of {STEPS.length}
                </h1>
                <span className="text-lg font-medium text-sky-600">
                  {STEPS[currentStep - 1].label}
                </span>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-sky-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${(currentStep / STEPS.length) * 100}%` }}
                />
              </div>

              {/* Step Indicators */}
              <div className="mt-6 flex items-center gap-2 overflow-x-auto pb-2">
                {STEPS.map((step, idx) => (
                  <button
                    key={step.id}
                    onClick={() => idx < currentStep && goToStep(step.id)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg whitespace-nowrap transition-colors ${
                      step.id === currentStep
                        ? 'bg-sky-600 text-white'
                        : step.id < currentStep
                        ? 'bg-green-100 text-green-700 cursor-pointer hover:bg-green-200'
                        : 'bg-gray-100 text-gray-500'
                    }`}
                  >
                    <span className="font-medium">{step.id}</span>
                    <span className="hidden sm:inline text-xs">{step.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step Content */}
            <Card className="p-6 mb-6">
              {renderStep()}
            </Card>

            {/* Navigation Buttons */}
            <div className="flex gap-4">
              {currentStep > 1 && (
                <Button
                  onClick={() => goToStep(currentStep - 1)}
                  variant="outline"
                  className="flex items-center gap-2"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Back
                </Button>
              )}

              {currentStep < STEPS.length && (
                <Button
                  onClick={() => {
                    if (canProceed()) {
                      goToStep(currentStep + 1);
                    }
                  }}
                  disabled={!canProceed()}
                  className="ml-auto flex items-center gap-2 btn-primary"
                >
                  Next
                  <ChevronRight className="w-4 h-4" />
                </Button>
              )}
            </div>
          </div>

          {/* Sidebar - Pricing Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <PricingSummary
                formData={formData}
                pricing={pricing}
                estimatedDuration={estimatedDuration}
                currentStep={currentStep}
                canViewReview={currentStep === STEPS.length}
                onReviewClick={() => goToStep(STEPS.length)}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
