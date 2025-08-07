import type { Handler } from '@netlify/functions';
import { soql } from '../../lib/salesforce';
// NOTE: In Netlify functions, relative imports from project root may require bundler config; adjust as needed.

export const handler: Handler = async (_event) => {
  try {
    // Example SOQL - adjust object names to your Trailhead Tracker version
    const records = await soql<any>('SELECT Id, Learner__c, Content__c, CompletedDate__c, SystemModstamp FROM TH_Completion__c ORDER BY SystemModstamp DESC LIMIT 10');
    // TODO: Upsert into Postgres here
    return { statusCode: 200, body: JSON.stringify({ synced: records.length }) };
  } catch (e:any) {
    return { statusCode: 500, body: e.message || 'sync error' };
  }
};
