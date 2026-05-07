import Property from '../models/Property.js';
import Lead from '../models/Lead.js';
import { generateSlug } from '../utils/slugify.js';

export const createProperty = async (req, res) => {
  try {
    const slug = generateSlug(req.body.title);
    const property = new Property({
      ...req.body,
      slug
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

export const getPendingProperties = async (req, res) => {
  try {
    const properties = await Property.find({ status: 'pending', isDeleted: false });
    res.json(properties);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updatePropertyStatus = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) return res.status(404).json({ message: 'Property not found' });

    property.status = req.body.status;
    if (req.body.status === 'approved' && !property.slug) {
      property.slug = generateSlug(property.title);
    }
    await property.save();

    res.json(property);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getLeads = async (req, res) => {
  try {
    const leads = await Lead.find()
      .populate('userId', 'name email phone')
      .populate('propertyId', 'title rent');
    res.json(leads);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateLeadStatus = async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id);
    if (!lead) return res.status(404).json({ message: 'Lead not found' });

    lead.status = req.body.status;
    await lead.save();

    res.json(lead);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
