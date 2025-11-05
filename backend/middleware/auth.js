import jwt from 'jsonwebtoken';
import User from '../models/User.js';

export const requireAuth = async (req, res, next) => {
  try {
    const auth = req.headers.authorization || '';
    const token = auth.startsWith('Bearer ') ? auth.slice(7) : null;
    if (!token) return res.status(401).json({ message: 'Unauthorized' });

    const payload = jwt.verify(token, process.env.JWT_SECRET || 'dev_secret');
    const user = await User.findById(payload.id).lean();
    if (!user) return res.status(401).json({ message: 'Unauthorized' });

    req.user = { id: user._id, email: user.email, isVerified: user.isVerified };
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Unauthorized' });
  }
};

export const requireVerified = (req, res, next) => {
  if (!req.user?.isVerified) {
    return res.status(403).json({ message: 'Email not verified' });
  }
  next();
};
