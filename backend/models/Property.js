import mongoose from 'mongoose';

const propertySchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: { type: String, enum: ['flat', 'pg', 'hostel', 'villa'], required: true },
  rent: { type: Number, required: true },
  location_hidden: { type: String }, // Internal use only
  collegeDistances: [{
    college: { type: String },
    distance: { type: Number } // in km
  }],
  features: [{ type: String }], // ac, wifi, food, parking
  sharingType: { type: String, enum: ['single', 'double', 'triple'] },
  furnishing: { type: String, enum: ['furnished', 'unfurnished', 'semi-furnished'] },
  media: [{ type: String }], // Image/video URLs
  description: { type: String },
  availability: { type: Boolean, default: true },
  isDeleted: { type: Boolean, default: false }, // Soft delete
  ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'approved' }
}, { timestamps: true });

export default mongoose.model('Property', propertySchema);
