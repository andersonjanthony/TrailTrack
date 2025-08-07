import { NextResponse } from 'next/server';
export async function GET() {
  // TODO: fetch next quiz set for the user
  return NextResponse.json({ questions: [] });
}
