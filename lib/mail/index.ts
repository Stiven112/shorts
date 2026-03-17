export interface MailService {
  sendMail(input: { to: string; subject: string; text: string }): Promise<void>;
}

export class ConsoleMailService implements MailService {
  async sendMail(input: { to: string; subject: string; text: string }) {
    console.log('Console mail:', input);
  }
}

export function getMailService(): MailService {
  return new ConsoleMailService();
}
