import React, { useState } from 'react';
import { useGetAdminBookings } from '../../hooks/admin/useAdminBookings';
import useAppStore from '../../store/store';

const AdminBookingList = () => {
  const user = useAppStore((state) => state.user);
  const { data: bookings, isLoading, isError, error } = useGetAdminBookings(user?.token);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredBookings = bookings?.filter(booking =>
    booking.userId.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    booking.showtimeId.movieId.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (isLoading) return <div className="text-center py-4">Loading bookings...</div>;
  if (isError) return <div className="text-center py-4 text-red-500">Error: {error.message}</div>;

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-3xl font-bold mb-6">Booking Management</h2>
      
      <div className="mb-4">
        <input
          type="text"
          placeholder="Search by user email or movie title"
          className="w-full p-2 rounded-md bg-gray-700 border-gray-600 text-white focus:ring-blue-500 focus:border-blue-500"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {filteredBookings.length === 0 ? (
        <p className="text-center text-gray-400">No bookings found.</p>
      ) : (
        <div className="bg-gray-800 rounded-lg shadow-xl overflow-hidden">
          <table className="min-w-full leading-normal">
            <thead>
              <tr className="bg-gray-700 text-gray-300 uppercase text-sm font-semibold">
                <th className="px-5 py-3 border-b-2 border-gray-600 text-left">User Email</th>
                <th className="px-5 py-3 border-b-2 border-gray-600 text-left">Movie Title</th>
                <th className="px-5 py-3 border-b-2 border-gray-600 text-left">Showtime</th>
                <th className="px-5 py-3 border-b-2 border-gray-600 text-left">Seats</th>
                <th className="px-5 py-3 border-b-2 border-gray-600 text-left">Total Price</th>
                <th className="px-5 py-3 border-b-2 border-gray-600 text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredBookings.map((booking) => (
                <tr key={booking._id} className="hover:bg-gray-700 transition-colors duration-150">
                  <td className="px-5 py-5 border-b border-gray-700 text-sm">
                    <p className="text-white whitespace-no-wrap">{booking.userId.email}</p>
                  </td>
                  <td className="px-5 py-5 border-b border-gray-700 text-sm">
                    <p className="text-white whitespace-no-wrap">{booking.showtimeId.movieId.title}</p>
                  </td>
                  <td className="px-5 py-5 border-b border-gray-700 text-sm">
                    <p className="text-white whitespace-no-wrap">
                      {new Date(booking.showtimeId.startTime).toLocaleString()}
                    </p>
                  </td>
                  <td className="px-5 py-5 border-b border-gray-700 text-sm">
                    <p className="text-white whitespace-no-wrap">{booking.seats.join(', ')}</p>
                  </td>
                  <td className="px-5 py-5 border-b border-gray-700 text-sm">
                    <p className="text-white whitespace-no-wrap">${booking.totalPrice}</p>
                  </td>
                  <td className="px-5 py-5 border-b border-gray-700 text-sm">
                    <span className="relative inline-block px-3 py-1 font-semibold text-green-900 leading-tight">
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 bg-green-200 opacity-50 rounded-full"
                      ></span>
                      <span className="relative">{booking.status}</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminBookingList;
