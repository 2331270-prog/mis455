const mongoose = require('mongoose');

const memberSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide member name'],
    trim: true
  },
  photo: {
    type: String,
    default: 'default-avatar.jpg'
  },
  bio: {
    type: String,
    required: [true, 'Please provide a short bio'],
    maxlength: [500, 'Bio cannot exceed 500 characters']
  },
  skills: [{
    type: String,
    trim: true
  }],
  profileUrl: {
    type: String,
    trim: true
  },
  position: {
    type: String,
    trim: true
  },
  department: {
    type: String,
    trim: true
  },
  studentId: {
    type: String,
    trim: true
  },
  email: {
    type: String,
    trim: true
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Virtual for full profile URL
memberSchema.virtual('fullProfileUrl').get(function() {
  return this.profileUrl ? `${process.env.FRONTEND_URL}/members/${this._id}` : null;
});

// Static method to get active members
memberSchema.statics.getActiveMembers = function() {
  return this.find({ isActive: true }).sort({ createdAt: -1 });
};

module.exports = mongoose.model('Member', memberSchema);