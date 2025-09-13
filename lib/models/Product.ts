import { Schema, model, models, Types } from 'mongoose';

const ProductSchema = new Schema({
  name: { type: String, required: true, index: 'text' },
  sku: { type: String, required: true, unique: true, index: true },
  description: String,
  category: { type: String, required: true, index: true },
  brand: { type: String, required: true, index: true },
  price: { type: Number, required: true },
  costPrice: { type: Number, required: true },
  currentStock: { type: Number, required: true },
  minimumStock: { type: Number, default: 10 },
  maximumStock: { type: Number, default: 1000 },
  supplierId: { type: Schema.Types.ObjectId, ref: 'Supplier' },
  images: [String],
  isActive: { type: Boolean, default: true },
  tags: [String],
}, { timestamps: true });

ProductSchema.index({ name: 'text', description: 'text', brand: 'text', category: 'text', tags: 'text' });

export type TProduct = {
  _id: Types.ObjectId;
  name: string;
  sku: string;
  description?: string;
  category: string;
  brand: string;
  price: number;
  costPrice: number;
  currentStock: number;
  minimumStock: number;
  maximumStock: number;
  supplierId?: Types.ObjectId;
  images?: string[];
  isActive: boolean;
  tags?: string[];
};

const Product = models.Product || model('Product', ProductSchema);
export default Product;