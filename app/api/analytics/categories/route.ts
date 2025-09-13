import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Product from '@/lib/models/Product';

export async function GET() {
  await connectDB();
  const dist = await Product.aggregate([
    { $group: { _id: '$category', count: { $sum: 1 }, stock: { $sum: '$currentStock' }, value: { $sum: { $multiply: ['$price', '$currentStock'] } } } },
    { $sort: { value: -1 } }
  ]);
  return NextResponse.json({ data: dist });
}