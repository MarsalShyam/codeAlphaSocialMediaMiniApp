import { useEffect, useState } from 'react';
import API from '../services/api';

export default function CommentList({ postId }) {
  const [comments, setComments] = useState([]);

  useEffect(() => {
    API.get(`/comments/${postId}`).then(res => setComments(res.data));
  }, [postId]);

  return (
    <div className="space-y-2">
      {comments.map(c => (
        <div key={c._id} className="flex gap-2 text-sm">
          <img
            src={c.user.profilePic || 'https://via.placeholder.com/24'}
            alt="user"
            className="w-6 h-6 rounded-full object-cover"
          />
          <div>
            <strong>{c.user.name}</strong> {c.text}
          </div>
        </div>
      ))}
    </div>
  );
}