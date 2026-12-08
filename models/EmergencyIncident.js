const crypto = require('node:crypto');
const mongoose = require('mongoose');
const categories = require('../../shared/emergencyCategories.json');

const incidentSchema = new mongoose.Schema({
  incidentId: { type: String, required: true, unique: true, default: () => crypto.randomUUID() },
  categoryId: { type: String, required: true, enum: categories.map((category) => category.id) },
  emergencyType: {
    type: String,
    required: true,
    trim: true,
    maxlength: 120,
    validate: {
      validator(value) {
        return categories.find((category) => category.id === this.categoryId)?.name.en === value;
      },
      message: 'Emergency type must match the selected category'
    }
  },
  subcategoryId: {
    type: String,
    required: true,
    enum: categories.flatMap((category) => category.subcategories.map((subcategory) => subcategory.id)),
    validate: {
      validator(value) {
        return categories.find((category) => category.id === this.categoryId)?.subcategories.some((subcategory) => subcategory.id === value);
      },
      message: 'Subcategory must belong to the selected category'
    }
  },
  subcategory: {
    type: String,
    required: true,
    trim: true,
    maxlength: 120,
    validate: {
      validator(value) {
        const category = categories.find((item) => item.id === this.categoryId);
        return category?.subcategories.find((subcategory) => subcategory.id === this.subcategoryId)?.name.en === value;
      },
      message: 'Subcategory name must match the selected emergency type'
    }
  },
  severity: { type: String, required: true, enum: ['Critical', 'High', 'Medium', 'Low'] },
  department: { type: String, required: true, trim: true, maxlength: 120 },
  phoneNumber: { type: String, required: true, trim: true, match: /^\+?[0-9][0-9\s()-]{2,19}$/ },
  state: { type: String, trim: true, maxlength: 120, default: '' },
  district: { type: String, trim: true, maxlength: 120, default: '' },
  latitude: { type: Number, required: true, min: -90, max: 90 },
  longitude: { type: Number, required: true, min: -180, max: 180 },
  mapLink: {
    type: String,
    required: true,
    validate: {
      validator: (value) => /^https:\/\/www\.google\.com\/maps\?q=-?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?,-?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(value),
      message: 'A valid Google Maps location link is required'
    }
  },
  message: { type: String, required: true, trim: true, maxlength: 1000 },
  status: { type: String, enum: ['Pending', 'In Progress', 'Resolved'], default: 'Pending', required: true }
}, { timestamps: true });

module.exports = mongoose.model('EmergencyIncident', incidentSchema);
