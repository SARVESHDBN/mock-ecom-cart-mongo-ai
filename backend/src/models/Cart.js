
import mongoose from 'mongoose';
const CartItemSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  qty: { type: Number, required: true, min: 1 }
});
const CartSchema = new mongoose.Schema({
  userId: { type: String, index: true },
  items: [CartItemSchema]
}, { timestamps: true });
export default mongoose.model('Cart', CartSchema);
