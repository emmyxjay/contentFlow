import { EmailProvider, EmailTemplate } from '../types';

/**
 * Resend email provider for production emails
 * Uses the Resend API (https://resend.com)
 */
export class ResendEmailProvider implements EmailProvider {
  private apiKey: string;
  private apiUrl = 'https://api.resend.com/emails';
  private fromEmail = 'noreply@sparklenest.com';

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async send(template: EmailTemplate): Promise<void> {
    const html = this.renderTemplate(template);

    const response = await fetch(this.apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${this.apiKey}`,
      },
      body: JSON.stringify({
        from: this.fromEmail,
        to: template.to,
        subject: template.subject,
        html,
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Failed to send email: ${error}`);
    }
  }

  async sendBatch(templates: EmailTemplate[]): Promise<void> {
    for (const template of templates) {
      await this.send(template);
    }
  }

  private renderTemplate(template: EmailTemplate): string {
    if (template.type === 'booking-confirmation') {
      return this.renderBookingConfirmation(template.data);
    } else if (template.type === 'admin-notification') {
      return this.renderAdminNotification(template.data);
    }
    return '';
  }

  private renderBookingConfirmation(data: Record<string, any>): string {
    const dateStr = new Date(data.scheduledDateTime).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    return `
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background-color: #0ea5e9; color: white; padding: 20px; border-radius: 5px; }
            .content { margin: 20px 0; }
            .field { margin: 10px 0; }
            .label { font-weight: bold; color: #0ea5e9; }
            .footer { margin-top: 20px; font-size: 12px; color: #666; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>Booking Confirmed!</h1>
              <p>Thank you for booking with SparkleNest Cleaning</p>
            </div>
            <div class="content">
              <p>Hi ${data.customerName},</p>
              <p>Your cleaning service has been confirmed. Here are your booking details:</p>

              <div class="field">
                <span class="label">Booking ID:</span> ${data.bookingId}
              </div>
              <div class="field">
                <span class="label">Service Type:</span> ${data.serviceType}
              </div>
              <div class="field">
                <span class="label">Scheduled Date & Time:</span> ${dateStr}
              </div>
              <div class="field">
                <span class="label">Address:</span> ${data.address}
              </div>
              <div class="field">
                <span class="label">Estimated Duration:</span> ${data.estimatedDurationMinutes} minutes
              </div>
              <div class="field">
                <span class="label">Price:</span> $${data.priceTotal.toFixed(2)}
              </div>

              <p style="margin-top: 20px;">If you need to reschedule or have any questions, please contact us.</p>
            </div>
            <div class="footer">
              <p>© 2024 SparkleNest Cleaning. All rights reserved.</p>
            </div>
          </div>
        </body>
      </html>
    `;
  }

  private renderAdminNotification(data: Record<string, any>): string {
    const dateStr = new Date(data.scheduledDateTime).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    return `
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background-color: #0ea5e9; color: white; padding: 20px; border-radius: 5px; }
            .field { margin: 10px 0; }
            .label { font-weight: bold; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>New Booking Received</h1>
            </div>
            <div class="content">
              <div class="field"><span class="label">Booking ID:</span> ${data.id}</div>
              <div class="field"><span class="label">Customer Name:</span> ${data.customerName}</div>
              <div class="field"><span class="label">Customer Email:</span> ${data.customerEmail}</div>
              <div class="field"><span class="label">Customer Phone:</span> ${data.customerPhone}</div>
              <div class="field"><span class="label">Service Type:</span> ${data.serviceType}</div>
              <div class="field"><span class="label">Scheduled:</span> ${dateStr}</div>
              <div class="field"><span class="label">Address:</span> ${data.address}</div>
              <div class="field"><span class="label">Total Price:</span> $${data.priceTotal.toFixed(2)}</div>
            </div>
          </div>
        </body>
      </html>
    `;
  }
}
