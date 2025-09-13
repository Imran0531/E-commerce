import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Product from '@/lib/models/Product';

export async function GET() {
  await connectDB();
  const [totals] = await Product.aggregate([
    {
      $group: {
        _id: null,
        totalProducts: { $sum: 1 },
        totalStock: { $sum: '$currentStock' },
        totalValue: { $sum: { $multiply: ['$price', '$currentStock'] } }
      }
    }
  ]);
  return NextResponse.json({ data: totals || { totalProducts: 0, totalStock: 0, totalValue: 0 } });
}