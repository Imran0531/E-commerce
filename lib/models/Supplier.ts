import { Schema, model, models } from 'mongoose';

const AddressSchema = new Schema({
  street: String,
  city: String,
  state: String,
  zipCode: String,
}, { _id: false });

const SupplierSchema = new Schema({
  name: { type: String, required: true, index: true },
  contactPerson: String,
  email: { type: String, required: true, index: true },
  phone: String,
  address: AddressSchema,
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

SupplierSchema.index({ name: 1, email: 1 });

export type TSupplier = typeof SupplierSchema extends infer U ? any : any; // minimal typing here for brevity

const Supplier = models.Supplier || model('Supplier', SupplierSchema);
export default Supplier;