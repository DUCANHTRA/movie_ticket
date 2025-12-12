import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useShowtime } from '../hooks/useShowtime';
import { useCreateBooking } from '../hooks/useBooking';
import useAppStore from '../store/store';

const BookingConfirmationScreen = () => {
  const { id: showtimeId } = useParams();
  const navigate = useNavigate();

  const user = useAppStore((state) => state.user);
  const selectedSeats = useAppStore((state) => state.selectedSeats);
  const clearSelectedSeats = useAppStore((state) => state.clearSelectedSeats);

  const { data: showtime, isLoading, isError, error } = useShowtime(showtimeId);
  const { mutate: createBooking, isPending, isSuccess, error: bookingError } = useCreateBooking();

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
    if (selectedSeats.length === 0 && !isSuccess) {
        navigate(`/book/${showtimeId}`);
    }
  }, [user, navigate, selectedSeats, isSuccess, showtimeId]);

  if (isLoading) {
    return <div className="container mx-auto p-4 text-center">Loading showtime details...</div>;
  }

  if (isError) {
    return <div className="container mx-auto p-4 text-center text-red-500">Error: {error.message}</div>;
  }

  if (!showtime) {
    return <div className="container mx-auto p-4 text-center">Showtime not found.</div>;
  }

  const totalPrice = selectedSeats.length * 10; // Assuming $10 per seat

  const handleConfirmBooking = () => {
    if (user && selectedSeats.length > 0) {
      createBooking({
        bookingData: {
          showtimeId: showtime._id,
          seats: selectedSeats,
          totalPrice,
        },
        token: user.token,
      });
    }
  };

  if (isSuccess) {
    return (
      <div className="container mx-auto p-4 text-center">
        <h2 className="text-3xl font-bold mb-4 text-green-500">Booking Confirmed!</h2>
        <p className="text-lg">Your seats {selectedSeats.join(', ')} for {showtime.movieId.title} at {new Date(showtime.startTime).toLocaleString()} have been booked.</p>
        <button
          onClick={() => navigate('/my-bookings')}
          className="mt-6 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          View My Bookings
        </button>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Confirm Your Booking</h2>
      {bookingError && <div className="text-red-500 mb-4">{bookingError.message}</div>}
      <div className="bg-gray-800 p-6 rounded-lg shadow-md mb-6">
        <h3 className="text-xl font-bold mb-2">{showtime.movieId.title}</h3>
        <p className="text-gray-300 mb-2">
          {showtime.theater} - Room {showtime.roomNumber}
        </p>
        <p className="text-gray-300 mb-4">
          {new Date(showtime.startTime).toLocaleString()}
        </p>
        <p className="text-lg font-semibold">Selected Seats: {selectedSeats.join(', ')}</p>
        <p className="text-lg font-semibold mt-2">Total Price: ${totalPrice}</p>
      </div>
      <button
        onClick={handleConfirmBooking}
        className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
        disabled={isPending}
      >
        {isPending ? 'Confirming...' : 'Confirm Booking'}
      </button>
      <button
        onClick={() => navigate(`/book/${showtimeId}`)}
        className="ml-4 bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded"
        disabled={isPending}
      >
        Go Back to Seat Selection
      </button>
    </div>
  );
};

export default BookingConfirmationScreen;