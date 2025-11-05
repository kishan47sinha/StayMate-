import mongoose from 'mongoose';

const pgListingSchema = new mongoose.Schema({
  pgName: {
    type: String,
    required: true
  },
  rent: {
    type: Number,
    required: true
  },
  address: {
    type: String,
    required: true
  },
  city: {
    type: String,
    required: true
  },
  ownerName: {
    type: String,
    required: true
  },
  contactNumber: {
    type: String,
    required: true
  },
  amenities: {
    wifi: {
      type: Boolean,
      default: false
    },
    ac: {
      type: Boolean,
      default: false
    },
    foodAvailable: {
      type: Boolean,
      default: false
    },
    distance: {
      type: String,
      default: 'N/A'
    }
  },
  ratings: {
    type: [
      {
        userId: {
          type: String,
          required: true
        },
        value: {
          type: Number,
          required: true,
          min: 1,
          max: 5
        }
      }
    ],
    default: []
  },
  imageUrl: {
    type: String,
    required: true
  },
  location: {
    type: String,
    required: true
  },
  googleMapsLink: {
    type: String,
    required: true
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: false
  }
}, {
  timestamps: true
});

// Virtual for average rating
pgListingSchema.virtual('averageRating').get(function() {
  const ratings = this.ratings || [];
  if (ratings.length === 0) return 0;
  const sum = ratings.reduce((acc, rating) => acc + rating.value, 0);
  return (sum / ratings.length).toFixed(1);
});

// Ensure virtuals are JSON serialized
pgListingSchema.set('toJSON', { virtuals: true });

const PGListing = mongoose.model('PGListing', pgListingSchema);

export default PGListing;
