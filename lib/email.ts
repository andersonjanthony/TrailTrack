import { ServerClient } from '@postmark/client';

const token = process.env.POSTMARK_TOKEN;
export const emailClient = token ? new ServerClient(token) : null;

export async function sendEmail(to: string, subject: string, html: string) {
  if (!emailClient) throw new Error('POSTMARK_TOKEN not set');
  return emailClient.sendEmail({
    From: 'no-reply@yourdomain.com',
    To: to,
    Subject: subject,
    HtmlBody: html,
  });
}
