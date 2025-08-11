// models/User.js
import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  bio: { type: String },
  profilePic: { type: String }, // path to image
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('User', userSchema);