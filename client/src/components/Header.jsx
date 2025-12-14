import React from 'react';
import { Link } from 'react-router-dom';
import useAppStore from '../../src/store/store';

const Header = () => {
  const user = useAppStore((state) => state.user);
  const setUser = useAppStore((state) => state.setUser);

  const logoutHandler = () => {
    localStorage.removeItem('userInfo');
    setUser(null);
    // Optionally redirect to login page
  };

  return (
    <header className="bg-gray-800/80 backdrop-blur-sm text-white p-4 sticky top-0 z-50">
      <nav className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-white hover:text-blue-400 transition-colors">
          MovieBooking
        </Link>
        <div>
          {user ? (
            <div className="flex items-center space-x-4">
              <span className="font-medium">Welcome, {user.name}</span>
              <Link to="/my-bookings" className="px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors">My Bookings</Link>
              {user.isAdmin && (
                <Link to="/admin" className="px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-700 transition-colors font-semibold">Admin Dashboard</Link>
              )}
              <button onClick={logoutHandler} className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg font-semibold transition-colors">
                Logout
              </button>
            </div>
          ) : (
            <div className="space-x-4">
              <Link to="/login" className="px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors">Login</Link>
              <Link to="/register" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors">Register</Link>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Header;