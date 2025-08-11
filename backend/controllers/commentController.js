// controllers/commentController.js
import Comment from '../models/Comment.js';

export const addComment = async (req, res) => {
  const { postId } = req.params;
  const { text } = req.body;

  try {
    const comment = new Comment({
      post: postId,
      user: req.user._id,
      text
    });
    await comment.save();
    res.status(201).json(comment);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const getComments = async (req, res) => {
  try {
    const comments = await Comment.find({ post: req.params.postId })
      .populate('user', 'name profilePic')
      .sort({ createdAt: -1 });
    res.json(comments);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};