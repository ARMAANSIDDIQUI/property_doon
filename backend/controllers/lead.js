import Lead from '../models/Lead.js';

export const createLead = async (req, res) => {
  try {
    const { propertyId, paymentProof } = req.body;
    
    const duplicate = await Lead.findOne({ userId: req.user.userId, propertyId, status: { $ne: 'rejected' } });
    if (duplicate) {
        return res.status(400).json({ message: 'You have already submitted a request for this property.' });
    }

    const lead = await Lead.create({
      userId: req.user.userId,
      propertyId,
      paymentProof
    });

    res.status(201).json(lead);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getMyLeads = async (req, res) => {
  try {
    const leads = await Lead.find({ userId: req.user.userId }).populate('propertyId', 'title category rent');
    res.json(leads);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
