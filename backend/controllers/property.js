import Property from '../models/Property.js';

// GET public properties (optimized with projection & lean)
export const getProperties = async (req, res) => {
  try {
    const { category, rentMin, rentMax, college, maxDistance, sharingType } = req.query;
    
    // Build query
    let query = { isDeleted: false, status: 'approved' };
    
    if (category) query.category = category;
    if (sharingType) query.sharingType = sharingType;
    if (rentMin || rentMax) {
      query.rent = {};
      if (rentMin) query.rent.$gte = Number(rentMin);
      if (rentMax) query.rent.$lte = Number(rentMax);
    }
    
    // Filter by college using MongoDB operators for speed
    if (college) {
      query.collegeDistances = {
        $elemMatch: { 
          college: { $regex: new RegExp(college, 'i') }, 
          distance: { $lte: Number(maxDistance || 50) } 
        }
      };
    }

    const properties = await Property.find(query)
      .select('title slug rent category sharingType collegeDistances media isPromoted furnishing')
      .sort({ isPromoted: -1, createdAt: -1 })
      .lean();

    res.json({ properties });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getPropertyBySlug = async (req, res) => {
  try {
    const property = await Property.findOne({ slug: req.params.slug, isDeleted: false }).lean();
    if (!property) return res.status(404).json({ message: 'Property not found' });
    res.json(property);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getPropertyById = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id).lean();
    if (!property) return res.status(404).json({ message: 'Property not found' });
    res.json(property);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const toggleShortlist = async (req, res) => {
  try {
    const { propertyId } = req.body;
    const user = req.user;
    const isShortlisted = user.shortlistedProperties.includes(propertyId);
    
    if (isShortlisted) {
      user.shortlistedProperties = user.shortlistedProperties.filter(id => id.toString() !== propertyId);
    } else {
      user.shortlistedProperties.push(propertyId);
    }
    await user.save();
    res.json({ shortlisted: !isShortlisted });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getFilterData = async (req, res) => {
  try {
    const [colleges, categories] = await Promise.all([
      Property.distinct('collegeDistances.college', { status: 'approved', isDeleted: false }),
      Property.distinct('category', { status: 'approved', isDeleted: false })
    ]);
    res.json({ colleges, categories });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createPropertyPublic = async (req, res) => {
  try {
    const property = new Property({
      ...req.body,
      status: 'pending',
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
