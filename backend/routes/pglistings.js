import express from 'express';
import PGListing from '../models/PGListing.js';
import { requireAuth, requireVerified } from '../middleware/auth.js';

const router = express.Router();

// GET all PG listings with optional filters
router.get('/', async (req, res) => {
  try {
    const { city, minRent, maxRent, wifi, ac, foodAvailable, distance } = req.query;
    
    let query = {};
    
    if (city) query.city = city;
    if (minRent || maxRent) {
      query.rent = {};
      if (minRent) query.rent.$gte = Number(minRent);
      if (maxRent) query.rent.$lte = Number(maxRent);
    }
    if (wifi === 'true') query['amenities.wifi'] = true;
    if (ac === 'true') query['amenities.ac'] = true;
    if (foodAvailable === 'true') query['amenities.foodAvailable'] = true;
    if (distance) query['amenities.distance'] = distance;
    
    const listings = await PGListing.find(query);
    res.json(listings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET PG listings created by current user
router.get('/mine', requireAuth, async (req, res) => {
  try {
    const listings = await PGListing.find({ createdBy: req.user.id });
    res.json(listings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET count of all PG listings (place before dynamic :id route)
router.get('/stats/count', async (req, res) => {
  try {
    const count = await PGListing.countDocuments();
    res.json({ count });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET single PG listing by ID
router.get('/:id', async (req, res) => {
  try {
    const listing = await PGListing.findById(req.params.id);
    if (!listing) {
      return res.status(404).json({ message: 'PG listing not found' });
    }
    res.json(listing);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST rating for a PG
router.post('/:id/rate', async (req, res) => {
  try {
    const { userId, value } = req.body;
    
    if (!userId || !value) {
      return res.status(400).json({ message: 'userId and value are required' });
    }
    
    if (value < 1 || value > 5) {
      return res.status(400).json({ message: 'Rating must be between 1 and 5' });
    }
    
    const listing = await PGListing.findById(req.params.id);
    if (!listing) {
      return res.status(404).json({ message: 'PG listing not found' });
    }
    
    // Check if user already rated
    const existingRating = listing.ratings.find(r => r.userId === userId);
    if (existingRating) {
      existingRating.value = value;
    } else {
      listing.ratings.push({ userId, value });
    }
    
    await listing.save();
    res.json(listing);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST create new PG listing (verified users only)
router.post('/', requireAuth, requireVerified, async (req, res) => {
  try {
    const payload = { ...req.body, createdBy: req.user.id };
    const listing = new PGListing(payload);
    await listing.save();
    res.status(201).json(listing);
  } catch (error) {
    console.error('Error creating PG listing:', error);
    res.status(400).json({ message: error.message });
  }
});

// UPDATE a PG listing (owner only)
router.put('/:id', requireAuth, async (req, res) => {
  try {
    const listing = await PGListing.findById(req.params.id);
    if (!listing) return res.status(404).json({ message: 'PG listing not found' });
    if (String(listing.createdBy) !== String(req.user.id)) {
      return res.status(403).json({ message: 'Not allowed to update this listing' });
    }

    const updatableFields = [
      'pgName',
      'rent',
      'address',
      'city',
      'ownerName',
      'contactNumber',
      'amenities',
      'imageUrl',
      'location',
      'googleMapsLink',
    ];

    updatableFields.forEach((field) => {
      if (field in req.body) {
        listing[field] = req.body[field];
      }
    });

    await listing.save();
    res.json(listing);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE a PG listing (owner only)
router.delete('/:id', requireAuth, async (req, res) => {
  try {
    const listing = await PGListing.findById(req.params.id);
    if (!listing) return res.status(404).json({ message: 'PG listing not found' });
    if (String(listing.createdBy) !== String(req.user.id)) {
      return res.status(403).json({ message: 'Not allowed to delete this listing' });
    }
    await listing.deleteOne();
    res.json({ message: 'Listing deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
