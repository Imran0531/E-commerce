import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import StockTransaction from '@/lib/models/StockTransaction';

export async function GET() {
  await connectDB();
  const last30 = await StockTransaction.aggregate([
    { $match: { createdAt: { $gte: new Date(Date.now() - 30*24*60*60*1000) } } },
    { $group: { _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
                in: { $sum: { $cond: [{ $eq: ['$type','IN'] }, '$quantity', 0] } },
                out: { $sum: { $cond: [{ $eq: ['$type','OUT'] }, '$quantity', 0] } },
                adj: { $sum: { $cond: [{ $eq: ['$type','ADJUSTMENT'] }, '$quantity', 0] } } } },
    { $sort: { _id: 1 } }
  ]);
  return NextResponse.json({ data: last30 });
}