import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Supplier from '@/lib/models/Supplier';

export async function GET() {
  await connectDB();
  const items = await Supplier.find().sort('name').lean();
  return NextResponse.json({ data: items });
}

export async function POST(req: Request) {
  await connectDB();
  const body = await req.json();
  const created = await Supplier.create(body);
  return NextResponse.json({ data: created }, { status: 201 });
}