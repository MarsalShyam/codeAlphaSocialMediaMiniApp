// controllers/userController.js
import User from '../models/User.js';
import Follow from '../models/Follow.js';
import path from 'path';
import fs from 'fs';

// @desc    Get user profile
export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update user profile + upload profile pic
export const updateProfile = async (req, res) => {
  const { name, bio } = req.body;
  const updates = { name, bio };

  if (req.file) {
    updates.profilePic = `/uploads/${req.file.filename}`;
  }

  try {
    const user = await User.findByIdAndUpdate(req.user._id, updates, { new: true });
    res.json({ id: user._id, name: user.name, bio: user.bio, profilePic: user.profilePic });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Follow user
export const followUser = async (req, res) => {
  const { id } = req.params; // user to follow

  if (req.user._id.toString() === id) {
    return res.status(400).json({ message: "You can't follow yourself" });
  }

  try {
    const follow = new Follow({
      follower: req.user._id,
      following: id
    });
    await follow.save();
    res.json({ message: 'Followed successfully' });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ message: 'Already following' });
    }
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Unfollow user
export const unfollowUser = async (req, res) => {
  const { id } = req.params;

  try {
    await Follow.deleteOne({ follower: req.user._id, following: id });
    res.json({ message: 'Unfollowed' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};