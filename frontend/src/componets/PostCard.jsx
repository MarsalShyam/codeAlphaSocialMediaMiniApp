// src/components/PostCard.jsx
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import CommentList from './CommentList';
import API from '../services/api';

export default function PostCard({ post, refresh }) {
  const { user } = useAuth();
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');

  const handleLike = async () => {
    try {
      await API.post(`/posts/${post._id}/like`);
      refresh();
    } catch (err) {
      console.error('Like failed:', err);
    }
  };

  const handleComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    try {
      await API.post(`/comments/${post._id}`, { text: commentText });
      setCommentText('');
      refresh();
    } catch (err) {
      console.error('Comment failed:', err);
    }
  };

  return (
    <div className="border rounded-lg p-4 mb-4 bg-white shadow">
      {/* User Info */}
      <div className="flex items-center gap-2 mb-2">
        <img
          src={post.user?.profilePic || 'https://via.placeholder.com/40'}
          alt="profile"
          className="w-10 h-10 rounded-full object-cover"
        />
        <div>
          <strong>{post.user?.name || 'Unknown User'}</strong>
          <div className="text-sm text-gray-500">
            {new Date(post.createdAt).toLocaleString()}
          </div>
        </div>
      </div>

      {/* Post Text */}
      <p className="mt-2">{post.text}</p>

      {/* Post Image */}
      {post.image && (
        <img
          src={post.image}
          alt="post"
          className="mt-2 max-h-96 w-full object-cover rounded"
        />
      )}

      {/* Like & Comment Actions */}
      <div className="mt-3 flex gap-4 text-sm text-gray-600">
        <button
          onClick={handleLike}
          className={post.likes?.includes(user?._id) ? 'text-red-500' : ''}
        >
          ❤️ {post.likes?.length || 0}
        </button>
        <button onClick={() => setShowComments(!showComments)}>
          💬 {post.comments?.length || 0}
        </button>
      </div>

      {/* Comments Section */}
      {showComments && (
        <div className="mt-4 border-t pt-3">
          <form onSubmit={handleComment} className="flex gap-2 mb-3">
            <input
              type="text"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Add a comment..."
              className="flex-1 p-1 border rounded text-sm"
            />
            <button
              type="submit"
              className="bg-blue-600 text-white px-2 rounded text-sm"
            >
              Post
            </button>
          </form>
          <CommentList postId={post._id} />
        </div>
      )}
    </div>
  );
}