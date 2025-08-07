import { NextResponse } from 'next/server';
export async function POST() {
  // TODO: create a practice test session
  return NextResponse.json({ id: 'test_123' }, { status: 201 });
}
