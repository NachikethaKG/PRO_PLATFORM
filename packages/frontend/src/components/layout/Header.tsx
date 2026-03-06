import React from 'react';
import { useNavigate, Link } from 'react-router-dom';

interface HeaderProps {
  user?: any;
}

export const Header: React.FC<HeaderProps> = ({ user }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    navigate('/auth/login');
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
      <div className="px-6 py-4 flex justify-between items-center">
        <Link to="/dashboard" className="text-2xl font-bold text-gray-900 hover:text-gray-700 no-underline">
          Pro Platform
        </Link>
        <div className="flex items-center gap-4">
          {user && (
            <>
              <span className="text-gray-600">{user.email}</span>
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};
