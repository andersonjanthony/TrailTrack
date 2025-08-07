import { NextResponse } from 'next/server';

export async function GET() {
  // TODO: compute from DB
  return NextResponse.json({ percent: 12, milestones: [25,50,75,100] });
}
