import React, { useState } from 'react';
import AdminMovieList from './AdminMovieList';
import AdminShowtimeList from './AdminShowtimeList';
import AdminBookingList from './AdminBookingList';

const AdminDashboardScreen = () => {
  const [activeTab, setActiveTab] = useState('Movies');

  const navItems = ['Movies', 'Showtimes', 'Bookings'];

  const renderContent = () => {
    switch (activeTab) {
      case 'Movies':
        return <AdminMovieList />;
      case 'Showtimes':
        return <AdminShowtimeList />;
      case 'Bookings':
        return <AdminBookingList />;
      default:
        return <AdminMovieList />;
    }
  };

  return (
    <div className="bg-gray-900 text-white min-h-screen p-8">
      <h1 className="text-3xl font-bold mb-6 text-blue-400">Admin Dashboard</h1>
      
      <div className="border-b border-gray-700">
        <nav className="-mb-px flex space-x-8" aria-label="Tabs">
          {navItems.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-200 focus:outline-none ${
                activeTab === tab
                  ? 'border-blue-500 text-blue-400'
                  : 'border-transparent text-gray-400 hover:text-gray-200 hover:border-gray-500'
              }`}
            >
              {tab}
            </button>
          ))}
        </nav>
      </div>

      <main className="mt-8">
        {renderContent()}
      </main>
    </div>
  );
};

export default AdminDashboardScreen;