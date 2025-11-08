
import mongoose from 'mongoose';
const OrderItemSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  qty: { type: Number, required: true, min: 1 },
  price: { type: Number, required: true }
});
const OrderSchema = new mongoose.Schema({
  userId: String,
  total: Number,
  items: [OrderItemSchema],
  createdAt: { type: Date, default: Date.now }
});
export default mongoose.model('Order', OrderSchema);
