import Contact from '../models/Contact.js';
import nodemailer from 'nodemailer';

export const submitContact = async (req, res) => {
  try {
    const { name, email, message } = req.body;
    
    // 1. Save to MongoDB
    const newContact = await Contact.create({ name, email, message });

    // 2. Send via Nodemailer (Mock configuration, requires real credentials in .env)
    const transporter = nodemailer.createTransport({
      service: 'gmail', // or your email provider
      auth: {
        user: process.env.EMAIL_USER || 'mock@example.com',
        pass: process.env.EMAIL_PASS || 'mockpassword'
      }
    });

    const mailOptions = {
      from: email,
      to: process.env.ADMIN_EMAIL || 'admin@studentstays.com',
      subject: `New Contact Request from ${name}`,
      text: message
    };

    // Ignore nodemailer errors in development if no credentials
    try {
      if (process.env.EMAIL_USER) {
        await transporter.sendMail(mailOptions);
      }
    } catch (err) {
      console.log('Nodemailer Error: Provide valid credentials to fix ->', err.message);
    }

    res.status(201).json({ message: 'Message sent successfully!', contact: newContact });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json(contacts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteContact = async (req, res) => {
  try {
    await Contact.findByIdAndDelete(req.params.id);
    res.json({ message: 'Contact message deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
