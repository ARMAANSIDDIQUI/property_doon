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
    
    // Filter by college
    if (college) {
      // If maxDistance is not provided, default to a high threshold like 50km
      query.collegeDistances = {
        $elemMatch: { 
          college: { $regex: new RegExp(college, 'i') }, 
          distance: { $lte: Number(maxDistance || 50) } 
        }
      };
    }

    const page = Math.max(Number(req.query.page) || 1, 1);
    const limit = Number(req.query.limit) || 9;
    const skip = limit * (page - 1);

    const count = await Property.countDocuments(query);
    const properties = await Property.find(query)
      .select('-location_hidden')
      .sort({ isPromoted: -1, createdAt: -1 }) // Promoted/Advertised listings First!
      .skip(skip)
      .limit(limit);

    res.json({ properties, page, pages: Math.ceil(count / limit), total: count });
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

export const createPropertyPublic = async (req, res) => {
  try {
    const property = new Property({
      ...req.body,
      status: 'pending', // Always pending for public submissions
      isPromoted: false,
      availability: true,
      isDeleted: false
    });

    const createdProperty = await property.save();
    res.status(201).json(createdProperty);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
