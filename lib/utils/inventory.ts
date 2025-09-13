import { z } from 'zod';

export const paginationSchema = z.object({
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(200).default(20),
  sort: z.string().optional(),
  q: z.string().optional(),
});

export const productCreateSchema = z.object({
  name: z.string().min(2),
  sku: z.string().min(1),
  description: z.string().optional(),
  category: z.string().min(1),
  brand: z.string().min(1),
  price: z.number().nonnegative(),
  costPrice: z.number().nonnegative(),
  currentStock: z.number().int(),
  minimumStock: z.number().int().default(10),
  maximumStock: z.number().int().default(1000),
  supplierId: z.string().optional(),
  images: z.array(z.string()).optional(),
  isActive: z.boolean().default(true),
  tags: z.array(z.string()).optional(),
});

export const productUpdateSchema = productCreateSchema.partial();

export const stockTxSchema = z.object({
  type: z.enum(['IN', 'OUT', 'ADJUSTMENT']),
  quantity: z.number().int().positive(),
  reason: z.string().min(1),
  referenceId: z.string().optional(),
  performedBy: z.string().optional(),
  notes: z.string().optional(),
});