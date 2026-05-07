import mongoose from 'mongoose';

const propertySchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: { type: String, required: true },
  rent: { type: Number, required: true },
  location_hidden: { type: String }, // Internal use only
  collegeDistances: [{
    college: { type: String },
    distance: { type: Number } // in km
  }],
  features: [{ type: String }], // ac, wifi, food, parking
  sharingType: { type: String },
  furnishing: { type: String },
  media: [{ type: String }], // Image/video URLs
  description: { type: String },
  availability: { type: Boolean, default: true },
  isDeleted: { type: Boolean, default: false }, // Soft delete
  ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  contactName: { type: String },
  contactPhone: { type: String },
  status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'approved' },
  isPromoted: { type: Boolean, default: false } // For advertisement/featured listings
}, { timestamps: true });

export default mongoose.model('Property', propertySchema);
