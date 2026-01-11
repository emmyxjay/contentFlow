export interface EmailTemplate {
  type: 'booking-confirmation' | 'admin-notification';
  to: string;
  subject: string;
  data: Record<string, any>;
}

export interface EmailProvider {
  send(template: EmailTemplate): Promise<void>;
  sendBatch(templates: EmailTemplate[]): Promise<void>;
}
