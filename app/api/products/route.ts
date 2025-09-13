import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Product from '@/lib/models/Product';
import { paginationSchema, productCreateSchema } from '@/lib/utils/inventory';

export async function GET(req: Request) {
  await connectDB();
  const { searchParams } = new URL(req.url);
  const parsed = paginationSchema.safeParse(Object.fromEntries(searchParams));
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  const { page, limit, sort, q } = parsed.data;

  const filter: any = {};
  const supplierId = searchParams.get('supplierId');
  const category = searchParams.get('category');
  const brand = searchParams.get('brand');
  const stockStatus = searchParams.get('stockStatus');

  if (supplierId) filter.supplierId = supplierId;
  if (category) filter.category = category;
  if (brand) filter.brand = brand;
  if (q) filter.$text = { $search: q };

  if (stockStatus === 'low') filter.$expr = { $lt: ['$currentStock', '$minimumStock'] };

  const skip = (page - 1) * limit;
  const [items, total] = await Promise.all([
    Product.find(filter)
      .sort(sort || '-createdAt')
      .skip(skip)
      .limit(limit)
      .lean(),
    Product.countDocuments(filter),
  ]);

  return NextResponse.json({ data: items, pagination: { page, limit, total } });
}

export async function POST(req: Request) {
  await connectDB();
  const body = await req.json();
  const parsed = productCreateSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

  // SKU uniqueness is guaranteed by unique index; surface nice error
  try {
    const created = await Product.create(parsed.data);
    return NextResponse.json({ data: created }, { status: 201 });
  } catch (e: any) {
    if (e?.code === 11000) {
      return NextResponse.json({ error: 'SKU already exists' }, { status: 409 });
    }
    throw e;
  }
}