import { NextResponse } from 'next/server';
export async function GET() { return NextResponse.json({ tasks: [] }); }
export async function POST() { return NextResponse.json({ ok: true }, { status: 201 }); }
