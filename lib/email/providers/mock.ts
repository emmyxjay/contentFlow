import { EmailProvider, EmailTemplate } from '../types';

/**
 * Mock email provider for development and testing
 * Logs emails to console instead of sending them
 */
export class MockEmailProvider implements EmailProvider {
  async send(template: EmailTemplate): Promise<void> {
    console.log('📧 [MOCK EMAIL]');
    console.log(`To: ${template.to}`);
    console.log(`Subject: ${template.subject}`);
    console.log(`Type: ${template.type}`);
    console.log('Data:', JSON.stringify(template.data, null, 2));
    console.log('---');
  }

  async sendBatch(templates: EmailTemplate[]): Promise<void> {
    for (const template of templates) {
      await this.send(template);
    }
  }
}
