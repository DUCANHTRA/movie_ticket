import React from 'react';
import { useUserBookings } from '../hooks/useBooking';
import useAppStore from '../store/store';
import { Link } from 'react-router-dom';

const UserBookingsScreen = () => {
  const user = useAppStore((state) => state.user);
  const { data: bookings, isLoading, isError, error } = useUserBookings(user?.token);

  if (!user) {
    return (
      <div className="text-center p-8">
        <h2 className="text-2xl font-bold mb-2">Access Denied</h2>
        <p className="text-gray-400">Please <Link to="/login" className="text-blue-400 hover:underline font-medium">login</Link> to view your bookings.</p>
      </div>
    );
  }

  if (isLoading) {
    return <div className="text-center text-xl p-8">Loading your bookings...</div>;
  }

  if (isError) {
    return <div className="text-center text-red-500 p-8">Error: {error.message}</div>;
  }

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-4xl font-extrabold mb-8 text-center">My Bookings</h2>
      {bookings.length === 0 ? (
        <p className="text-center text-lg text-gray-400">You have no bookings yet. Book a movie now!</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {bookings.map((booking) => (
            <div key={booking._id} className="bg-gray-800 rounded-xl shadow-lg p-6">
              <h3 className="text-2xl font-bold mb-2 text-blue-300">{booking.showtimeId.movieId.title}</h3>
              <p className="text-gray-400">Theater: <span className="font-medium">{booking.showtimeId.theater} - Room {booking.showtimeId.roomNumber}</span></p>
              <p className="text-gray-400">Time: <span className="font-medium">{new Date(booking.showtimeId.startTime).toLocaleString([], { dateStyle: 'full', timeStyle: 'short' })}</span></p>
              <p className="text-gray-300 mt-4">Seats: <span className="font-semibold text-white">{booking.seats.join(', ')}</span></p>
              <p className="text-gray-300">Total Price: <span className="font-semibold text-green-400">${booking.totalPrice}</span></p>
              <p className="text-gray-300">Status: <span className="font-semibold">{booking.status}</span></p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default UserBookingsScreen;