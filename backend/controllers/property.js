import Property from '../models/Property.js';

// GET public properties (only needed info, obfuscate exact loc if necessary)
export const getProperties = async (req, res) => {
  try {
    const { category, minRent, maxRent, college, maxDistance, sharingType, furnishing, features } = req.query;
    
    // Build query
    let query = { isDeleted: false, status: 'approved' };
    
    if (category) query.category = category;
    if (sharingType) query.sharingType = sharingType;
    if (furnishing) query.furnishing = furnishing;
    if (minRent || maxRent) {
      query.rent = {};
      if (minRent) query.rent.$gte = Number(minRent);
      if (maxRent) query.rent.$lte = Number(maxRent);
    }
    
    // Filter by features (ac, wifi, etc)
    if (features) {
      const featureArray = features.split(',');
      query.features = { $all: featureArray };
    }
    
    // Filter by college distance
    if (college && maxDistance) {
      query.collegeDistances = {
        $elemMatch: { college: { $regex: new RegExp(college, 'i') }, distance: { $lte: Number(maxDistance) } }
      };
    }

    const properties = await Property.find(query).select('-location_hidden').sort({ createdAt: -1 });
    res.json(properties);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getPropertyById = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id).select('-location_hidden');
    if (!property || property.isDeleted) return res.status(404).json({ message: 'Property not found' });
    res.json(property);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
