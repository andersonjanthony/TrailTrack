import { NextResponse } from 'next/server';
export async function POST(_: Request, { params }: { params: { id: string }}) {
  // TODO: grade submission
  return NextResponse.json({ id: params.id, score: 85 });
}
