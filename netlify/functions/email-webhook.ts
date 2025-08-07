import type { Handler } from '@netlify/functions';

export const handler: Handler = async (event) => {
  // Receive Postmark webhooks and update email_events table
  // TODO: validate signature, parse event, persist
  return { statusCode: 200, body: 'ok' };
};
