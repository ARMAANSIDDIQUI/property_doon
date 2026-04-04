import mongoose from 'mongoose';

const systemConfigSchema = new mongoose.Schema({
  categories: [{ type: String }],
  sharingTypes: [{ type: String }],
  furnishings: [{ type: String }]
}, { timestamps: true });

export default mongoose.model('SystemConfig', systemConfigSchema);
