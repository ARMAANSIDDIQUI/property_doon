import SystemConfig from '../models/SystemConfig.js';

export const getConfig = async (req, res) => {
  try {
    let config = await SystemConfig.findOne();
    if (!config) {
      // Seed default dynamic values if completely empty
      config = await SystemConfig.create({
        categories: ['Flat', 'PG', 'Hostel', 'Villa'],
        sharingTypes: ['Single', 'Double', 'Triple'],
        furnishings: ['Furnished', 'Semi-Furnished', 'Unfurnished'],
        colleges: ['Graphic Era University', 'UPES', 'DIT University', 'Uttaranchal University']
      });
    }
    res.json(config);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Admin route to update config
export const updateConfig = async (req, res) => {
  const { categories, sharingTypes, furnishings, colleges } = req.body;
  try {
    let config = await SystemConfig.findOne();
    if (config) {
      config.categories = categories || config.categories;
      config.sharingTypes = sharingTypes || config.sharingTypes;
      config.furnishings = furnishings || config.furnishings;
      config.colleges = colleges || config.colleges;
      await config.save();
    } else {
      config = await SystemConfig.create({ categories, sharingTypes, furnishings, colleges });
    }
    res.json(config);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
