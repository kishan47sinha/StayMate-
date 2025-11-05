import mongoose from 'mongoose';

const roommatePostSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  genderPreference: {
    type: String,
    enum: ['Male', 'Female', 'Any'],
    required: true
  },
  rentShare: {
    type: Number,
    required: true
  },
  location: {
    type: String,
    required: true
  },
  city: {
    type: String,
    required: true
  },
  contactNumber: {
    type: String,
    required: true
  },
  description: {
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

const RoommatePost = mongoose.model('RoommatePost', roommatePostSchema);

export default RoommatePost;
