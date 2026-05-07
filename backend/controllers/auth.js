import User from '../models/User.js';
import jwt from 'jsonwebtoken';
import { OAuth2Client } from 'google-auth-library';

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

const generateToken = (res, userId, role) => {
  const token = jwt.sign({ userId, role }, process.env.JWT_SECRET || 'fallback_secret', {
    expiresIn: '30d'
  });
  res.cookie('jwt', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV !== 'development',
    sameSite: 'strict',
    maxAge: 30 * 24 * 60 * 60 * 1000
  });
};

export const registerStudent = async (req, res) => {
  try {
    const { name, email, phone, preferredArea, budget, college } = req.body;
    
    let user = await User.findOne({ email });
    if (user) return res.status(400).json({ message: 'User already exists' });

    user = await User.create({
      name, email, phone, role: 'student', preferredArea, budget, college
    });

    generateToken(res, user._id, user.role);
    res.status(201).json({ _id: user._id, name: user.name, email: user.email, role: user.role });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const googleAuth = async (req, res) => {
  try {
    const { credential } = req.body;
    const ticket = await client.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID
    });
    
    const { name, email, picture } = ticket.getPayload();
    let user = await User.findOne({ email });
    
    if (!user) {
      user = await User.create({ name, email, profilePic: picture, role: 'student' });
    } else if (!user.profilePic) {
      // Update profile pic if missing
      user.profilePic = picture;
      await user.save();
    }

    generateToken(res, user._id, user.role);
    res.status(200).json({ 
      _id: user._id, 
      name: user.name, 
      email: user.email, 
      role: user.role,
      profilePic: user.profilePic 
    });
  } catch (error) {
    res.status(500).json({ message: 'Google Auth Failed' });
  }
};

export const logout = (req, res) => {
  res.cookie('jwt', '', { httpOnly: true, expires: new Date(0) });
  res.status(200).json({ message: 'Logged out successfully' });
};
