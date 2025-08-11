import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <nav className="bg-blue-600 text-white p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <h1
          onClick={() => navigate('/')}
          className="text-xl font-bold cursor-pointer"
        >
          SocialApp
        </h1>
        <div className="flex gap-4">
          {user ? (
            <>
              <span>Welcome, {user.name}</span>
              <button onClick={logout} className="bg-red-500 px-3 py-1 rounded">
                Logout
              </button>
            </>
          ) : (
            <>
              <button onClick={() => navigate('/login')} className="hover:underline">
                Login
              </button>
              <button onClick={() => navigate('/register')} className="hover:underline">
                Register
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}