import { Schema, model, models } from 'mongoose';

const StockTransactionSchema = new Schema({
  productId: { type: Schema.Types.ObjectId, ref: 'Product', index: true },
  type: { type: String, enum: ['IN', 'OUT', 'ADJUSTMENT'], required: true },
  quantity: { type: Number, required: true },
  reason: { type: String, required: true },
  referenceId: String,
  performedBy: String,
  notes: String,
}, { timestamps: { createdAt: true, updatedAt: false } });

StockTransactionSchema.index({ createdAt: -1 });

const StockTransaction = models.StockTransaction || model('StockTransaction', StockTransactionSchema);
export default StockTransaction;