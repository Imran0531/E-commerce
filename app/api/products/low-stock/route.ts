import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Product from '@/lib/models/Product';

export async function GET() {
  await connectDB();
  const items = await Product.find({ $expr: { $lt: ['$currentStock', '$minimumStock'] } })
    .sort({ currentStock: 1 })
    .lean();
  return NextResponse.json({ data: items });
}