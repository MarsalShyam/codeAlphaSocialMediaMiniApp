// models/Follow.js
import mongoose from 'mongoose';

const followSchema = new mongoose.Schema({
  follower: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, // who follows
  following: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true } // who is followed
}, { timestamps: true });

followSchema.index({ follower: 1, following: 1 }, { unique: true }); // prevent duplicate follows

export default mongoose.model('Follow', followSchema);