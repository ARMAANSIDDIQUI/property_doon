import mongoose from 'mongoose';

const heroContentSchema = new mongoose.Schema({
  images: [{
    imageUrl: String,
    title: String,
    subtitle: String,
    badgeText: String,
    isActive: { type: Boolean, default: true }
  }]
}, { timestamps: true });

export default mongoose.model('HeroContent', heroContentSchema);
