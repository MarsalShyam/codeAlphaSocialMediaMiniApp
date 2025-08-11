// src/pages/Home.jsx
import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext'; // ✅ Correct: hook from context
import PostCard from '../components/PostCard';     // ✅ Correct: PostCard is in components/
import API from '../services/api';                // ✅ Standard import
import Post from '../componets/Post';

export default function Home() {
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [text, setText] = useState('');
  const [image, setImage] = useState(null);

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    try {
      const res = await API.get('/posts');
      setPosts(res.data);
    } catch (err) {
      console.error('Failed to load posts:', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('text', text);
    if (image) formData.append('image', image);

    try {
      await API.post('/posts', formData);
      setText('');
      setImage(null);
      loadPosts(); // Refresh posts
    } catch (err) {
      alert('Failed to create post');
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-4">
      {/* Post creation form (only if logged in) */}
      {user && (
        <form onSubmit={handleSubmit} className="mb-6">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="What's on your mind?"
            className="w-full p-2 border rounded mb-2"
            rows="3"
          />
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0])}
            className="mb-2"
          />
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Post
          </button>
        </form>
      )}

      {/* Render posts */}
      {posts.length > 0 ? (
        posts.map((post) => (
          <Post key={post._id} post={post} refresh={loadPosts} />
        ))
      ) : (
        <p className="text-gray-500">No posts yet.</p>
      )}
    </div>
  );
}