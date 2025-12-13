import express from 'express';
import RoommatePost from '../models/RoommatePost.js';
import { requireAuth, requireVerified } from '../middleware/auth.js';

const router = express.Router();

// GET all roommate posts with optional filters
router.get('/', async (req, res) => {
  try {
    const { city, genderPreference, minRent, maxRent } = req.query;
    
    let query = {};
    
    if (city) query.city = city;
    if (genderPreference) query.genderPreference = genderPreference;
    if (minRent || maxRent) {
      query.rentShare = {};
      if (minRent) query.rentShare.$gte = Number(minRent);
      if (maxRent) query.rentShare.$lte = Number(maxRent);
    }
    
    const posts = await RoommatePost.find(query);
    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET roommate posts created by current user
router.get('/mine', requireAuth, async (req, res) => {
  try {
    const posts = await RoommatePost.find({ createdBy: req.user.id });
    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET count of all roommate posts (place before dynamic :id route)
router.get('/stats/count', async (req, res) => {
  try {
    const count = await RoommatePost.countDocuments();
    res.json({ count });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET single roommate post by ID
router.get('/:id', async (req, res) => {
  try {
    const post = await RoommatePost.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: 'Roommate post not found' });
    }
    res.json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST create new roommate post (verified users only)
router.post('/', requireAuth, requireVerified, async (req, res) => {
  try {
    const payload = { ...req.body, createdBy: req.user.id };
    const post = new RoommatePost(payload);
    await post.save();
    res.status(201).json(post);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// UPDATE a roommate post (owner only)
router.put('/:id', requireAuth, async (req, res) => {
  try {
    const post = await RoommatePost.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Roommate post not found' });
    if (String(post.createdBy) !== String(req.user.id)) {
      return res.status(403).json({ message: 'Not allowed to update this post' });
    }

    const updatableFields = [
      'name',
      'genderPreference',
      'rentShare',
      'location',
      'city',
      'contactNumber',
      'description',
    ];

    updatableFields.forEach((field) => {
      if (field in req.body) {
        post[field] = req.body[field];
      }
    });

    await post.save();
    res.json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE a roommate post (owner only)
router.delete('/:id', requireAuth, async (req, res) => {
  try {
    const post = await RoommatePost.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Roommate post not found' });
    if (String(post.createdBy) !== String(req.user.id)) {
      return res.status(403).json({ message: 'Not allowed to delete this post' });
    }
    await post.deleteOne();
    res.json({ message: 'Post deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
