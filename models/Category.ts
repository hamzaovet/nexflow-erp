import { Schema, model, models } from 'mongoose';

const CategorySchema = new Schema({
  name: { type: String, required: true },
  description: { type: String },
  type: { type: String, enum: ['product', 'material'], required: true },
}, { timestamps: true });

export default models.Category || model('Category', CategorySchema);
