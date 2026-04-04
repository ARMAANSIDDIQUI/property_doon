import Property from '../models/Property.js';

export const createProperty = async (req, res) => {
  try {
    const property = new Property({
      ...req.body,
      // ownerId could be req.user._id if owner is adding, but admin does it here
    });

    const createdProperty = await property.save();
    res.status(201).json(createdProperty);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const updateProperty = async (req, res) => {
  try {
    const property = await Property.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!property) return res.status(404).json({ message: 'Property not found' });
    
    res.json(property);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) return res.status(404).json({ message: 'Property not found' });

    property.isDeleted = true;
    await property.save();

    res.json({ message: 'Property soft deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
