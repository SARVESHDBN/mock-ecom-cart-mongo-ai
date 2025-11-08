
import mongoose from 'mongoose';
const ProductSchema = new mongoose.Schema({
  title: { type: String, required: true },
  price: { type: Number, required: true },
  image: String,
  brand: String,
  sizes: [String],
  qualityRating: Number,
  warrantyMonths: Number,
  category: String,
  description: String
}, { timestamps: true });
export default mongoose.model('Product', ProductSchema);
