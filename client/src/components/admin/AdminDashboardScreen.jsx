import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';

const AdminDashboardScreen = () => {
  const location = useLocation();

  const navItems = [
    { name: 'Movies', path: '/admin/movies' },
    { name: 'Showtimes', path: '/admin/showtimes' },
    { name: 'Bookings', path: '/admin/bookings' },
  ];

  return (
    <div className="flex h-screen bg-gray-900 text-white">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-800 p-6 shadow-lg">
        <h2 className="text-3xl font-bold mb-8 text-blue-400">Admin Panel</h2>
        <nav>
          <ul>
            {navItems.map((item) => (
              <li key={item.path} className="mb-4">
                <Link
                  to={item.path}
                  className={`block py-2 px-4 rounded-lg transition-colors duration-200 ${
                    location.pathname === item.path
                      ? 'bg-blue-600 text-white'
                      : 'hover:bg-gray-700 text-gray-300'
                  }`}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminDashboardScreen;