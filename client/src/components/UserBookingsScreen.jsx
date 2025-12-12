import React from 'react';
import { useUserBookings } from '../hooks/useBooking';
import useAppStore from '../store/store';
import { Link } from 'react-router-dom';

const UserBookingsScreen = () => {
  const user = useAppStore((state) => state.user);
  const { data: bookings, isLoading, isError, error } = useUserBookings(user?.token);

  if (!user) {
    return (
      <div className="container mx-auto p-4 text-center">
        Please <Link to="/login" className="text-blue-400 hover:underline">login</Link> to view your bookings.
      </div>
    );
  }

  if (isLoading) {
    return <div className="container mx-auto p-4 text-center">Loading bookings...</div>;
  }

  if (isError) {
    return <div className="container mx-auto p-4 text-center text-red-500">Error: {error.message}</div>;
  }

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">My Bookings</h2>
      {bookings.length === 0 ? (
        <p className="text-center">You have no bookings yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {bookings.map((booking) => (
            <div key={booking._id} className="bg-gray-800 rounded-lg shadow-md p-4">
              <h3 className="text-xl font-bold mb-2">{booking.showtimeId.movieId.title}</h3>
              <p className="text-gray-300">Theater: {booking.showtimeId.theater} - Room {booking.showtimeId.roomNumber}</p>
              <p className="text-gray-300">Time: {new Date(booking.showtimeId.startTime).toLocaleString()}</p>
              <p className="text-gray-300">Seats: {booking.seats.join(', ')}</p>
              <p className="text-gray-300">Total Price: ${booking.totalPrice}</p>
              <p className="text-gray-300">Status: {booking.status}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default UserBookingsScreen;