const mongoose = require('mongoose');
const subcategorySchema = new mongoose.Schema({
  id: { type: String, required: true },
  name: { type: String, required: true },
  nameTamil: { type: String, required: true }
}, { _id: false });

const categorySchema = new mongoose.Schema({
  categoryId: { type: String, unique: true, sparse: true },
  name: { type: String, required: true, unique: true },
  nameTamil: { type: String, default: '' },
  description: String,
  descriptionTamil: { type: String, default: '' },
  icon: String,
  subcategories: { type: [subcategorySchema], default: [] },
  isActive: { type: Boolean, default: true }
});
module.exports = mongoose.model('Category', categorySchema);
