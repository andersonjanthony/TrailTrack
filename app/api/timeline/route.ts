import { NextResponse } from 'next/server';
export async function GET() {
  // TODO: query from DB
  return NextResponse.json({ items: [] });
}
