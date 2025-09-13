import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Product from '@/lib/models/Product';
import StockTransaction from '@/lib/models/StockTransaction';
import { stockTxSchema } from '@/lib/utils/inventory';

export async function POST(req: Request, { params }: { params: { id: string } }) {
  await connectDB();
  const body = await req.json();
  const parsed = stockTxSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

  const product = await Product.findById(params.id);
  if (!product) return NextResponse.json({ error: 'Product not found' }, { status: 404 });

  const { type, quantity } = parsed.data;
  let delta = 0;
  if (type === 'IN') delta = quantity;
  else if (type === 'OUT') delta = -quantity;
  else delta = quantity; // ADJUSTMENT can be +/-

  product.currentStock = Math.max(0, product.currentStock + delta);
  await product.save();

  const tx = await StockTransaction.create({ ...parsed.data, productId: product._id });
  return NextResponse.json({ data: { product, transaction: tx } });
}