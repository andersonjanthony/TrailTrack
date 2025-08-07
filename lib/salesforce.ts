import crypto from 'crypto';
import jwt from 'jsonwebtoken'; // We'll inline a minimal signer via crypto for JWT if needed
import fetch from 'node-fetch';

// Because we can't add jsonwebtoken here easily in serverless, a simple JWT builder using crypto:
function buildJwtAssertion(issuer: string, subject: string, audience: string, privateKeyPem: string) {
  const header = Buffer.from(JSON.stringify({ alg: 'RS256', typ: 'JWT' })).toString('base64url');
  const now = Math.floor(Date.now() / 1000);
  const payload = Buffer.from(JSON.stringify({
    iss: issuer, sub: subject, aud: audience, iat: now, exp: now + 3 * 60
  })).toString('base64url');
  const data = `${header}.${payload}`;
  const signer = crypto.createSign('RSA-SHA256');
  signer.update(data);
  const signature = signer.sign(privateKeyPem).toString('base64url');
  return `${data}.${signature}`;
}

export async function getSalesforceAccessToken() {
  const loginUrl = process.env.SF_LOGIN_URL || 'https://login.salesforce.com';
  const clientId = process.env.SF_CLIENT_ID!;
  const username = process.env.SF_USERNAME!;
  const privateKeyB64 = process.env.SF_JWT_PRIVATE_KEY_B64!;
  if (!clientId || !username || !privateKeyB64) throw new Error('Salesforce JWT env not set');

  const privateKey = Buffer.from(privateKeyB64, 'base64').toString('utf-8');
  const assertion = buildJwtAssertion(clientId, username, loginUrl, privateKey);

  const resp = await fetch(`${loginUrl}/services/oauth2/token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion
    })
  });
  if (!resp.ok) {
    const text = await resp.text();
    throw new Error(`Salesforce token error: ${resp.status} ${text}`);
  }
  return resp.json() as Promise<{ access_token: string, instance_url: string }>;
}

export async function soql<T=any>(query: string): Promise<T[]> {
  const { access_token, instance_url } = await getSalesforceAccessToken();
  const url = `${instance_url}/services/data/v60.0/query?q=${encodeURIComponent(query)}`;
  const resp = await fetch(url, { headers: { Authorization: `Bearer ${access_token}` } });
  if (!resp.ok) throw new Error(`SOQL error ${resp.status}: ${await resp.text()}`);
  const data = await resp.json();
  return data.records as T[];
}
