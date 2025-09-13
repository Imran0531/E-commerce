import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import StockTransaction from '@/lib/models/StockTransaction';

export async function GET(req: Request) {
  await connectDB();
  const { searchParams } = new URL(req.url);
  const type = searchParams.get('type');
  const productId = searchParams.get('productId');
  const from = searchParams.get('from');
  const to = searchParams.get('to');

  const filter: any = {};
  if (type) filter.type = type;
  if (productId) filter.productId = productId;
  if (from || to) filter.createdAt = {
    ...(from ? { $gte: new Date(from) } : {}),
    ...(to ? { $lte: new Date(to) } : {})
  };

  const items = await StockTransaction.find(filter).sort('-createdAt').limit(500).lean();
  return NextResponse.json({ data: items });
}