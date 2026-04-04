import SystemConfig from '../models/SystemConfig.js';

export const getConfig = async (req, res) => {
  try {
    let config = await SystemConfig.findOne();
    if (!config) {
      // Seed default dynamic values if completely empty
      config = await SystemConfig.create({
        categories: ['Flat', 'PG', 'Hostel', 'Villa'],
        sharingTypes: ['Single', 'Double', 'Triple'],
        furnishings: ['Furnished', 'Semi-Furnished', 'Unfurnished']
      });
    }
    res.json(config);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Admin route to update config
export const updateConfig = async (req, res) => {
  const { categories, sharingTypes, furnishings } = req.body;
  try {
    let config = await SystemConfig.findOne();
    if (config) {
      config.categories = categories || config.categories;
      config.sharingTypes = sharingTypes || config.sharingTypes;
      config.furnishings = furnishings || config.furnishings;
      await config.save();
    } else {
      config = await SystemConfig.create({ categories, sharingTypes, furnishings });
    }
    res.json(config);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
