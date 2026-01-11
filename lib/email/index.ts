import { EmailProvider, EmailTemplate } from './types';
import { MockEmailProvider } from './providers/mock';
import { ResendEmailProvider } from './providers/resend';

let emailProvider: EmailProvider | null = null;

/**
 * Initialize the email provider based on environment variables
 */
export function initializeEmailProvider(): EmailProvider {
  if (emailProvider) {
    return emailProvider;
  }

  const providerType = process.env.EMAIL_PROVIDER || 'mock';

  if (providerType === 'resend' && process.env.RESEND_API_KEY) {
    emailProvider = new ResendEmailProvider(process.env.RESEND_API_KEY);
  } else {
    // Default to mock provider
    emailProvider = new MockEmailProvider();
  }

  return emailProvider;
}

/**
 * Get the current email provider or initialize it
 */
export function getEmailProvider(): EmailProvider {
  if (!emailProvider) {
    return initializeEmailProvider();
  }
  return emailProvider;
}

/**
 * Send a booking confirmation email to customer
 */
export async function sendBookingConfirmation(
  customerEmail: string,
  bookingDetails: {
    id: string;
    customerName: string;
    serviceType: string;
    scheduledDateTime: string;
    address: string;
    priceTotal: number;
    estimatedDurationMinutes: number;
  }
): Promise<void> {
  const provider = getEmailProvider();

  const template: EmailTemplate = {
    type: 'booking-confirmation',
    to: customerEmail,
    subject: `Booking Confirmation - ${bookingDetails.id}`,
    data: {
      customerName: bookingDetails.customerName,
      bookingId: bookingDetails.id,
      serviceType: bookingDetails.serviceType,
      scheduledDateTime: bookingDetails.scheduledDateTime,
      address: bookingDetails.address,
      priceTotal: bookingDetails.priceTotal,
      estimatedDurationMinutes: bookingDetails.estimatedDurationMinutes,
    },
  };

  await provider.send(template);
}

/**
 * Send admin notification about new booking
 */
export async function sendAdminNotification(
  adminEmail: string,
  bookingDetails: {
    id: string;
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    serviceType: string;
    scheduledDateTime: string;
    address: string;
    priceTotal: number;
  }
): Promise<void> {
  const provider = getEmailProvider();

  const template: EmailTemplate = {
    type: 'admin-notification',
    to: adminEmail,
    subject: `New Booking Created - ${bookingDetails.id}`,
    data: {
      ...bookingDetails,
    },
  };

  await provider.send(template);
}

export type { EmailProvider, EmailTemplate };
