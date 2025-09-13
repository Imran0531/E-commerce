import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Supplier from '@/lib/models/Supplier';

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  await connectDB();
  const body = await req.json();
  const updated = await Supplier.findByIdAndUpdate(params.id, body, { new: true }).lean();
  if (!updated) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json({ data: updated });
}

export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  await connectDB();
  const deleted = await Supplier.findByIdAndDelete(params.id).lean();
  if (!deleted) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json({ data: true });
}