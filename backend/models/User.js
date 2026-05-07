import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String },
  profilePic: { type: String },
  role: { type: String, enum: ['student', 'admin', 'owner'], default: 'student' },
  preferredArea: { type: String },
  budget: { type: Number },
  college: { type: String },
  shortlistedProperties: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Property' }]
}, { timestamps: true });

export default mongoose.model('User', userSchema);
