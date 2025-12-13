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
      <div className="text-center p-8">
        <div className="bg-green-500/20 text-green-200 rounded-full w-24 h-24 mx-auto flex items-center justify-center mb-6">
            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
        </div>
        <h2 className="text-3xl font-bold mb-4 text-white">Booking Confirmed!</h2>
        <p className="text-lg text-gray-300 max-w-2xl mx-auto">Your seats <span className="font-bold text-blue-300">{selectedSeats.join(', ')}</span> for <span className="font-bold">{showtime.movieId.title}</span> have been booked.</p>
        <p className="text-gray-400 mb-8">A confirmation has been sent to your email.</p>
        <button
          onClick={() => navigate('/my-bookings')}
          className="mt-6 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-colors"
        >
          View My Bookings
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-4">
      <h2 className="text-3xl font-bold mb-6">Confirm Your Booking</h2>
      {bookingError && <div className="bg-red-500/20 text-red-300 p-3 rounded-lg mb-4">{bookingError.message}</div>}
      <div className="bg-gray-800 p-8 rounded-2xl shadow-lg mb-6">
        <h3 className="text-2xl font-bold mb-2">{showtime.movieId.title}</h3>
        <p className="text-gray-400 mb-1">
            {showtime.theater} - Room {showtime.roomNumber}
        </p>
        <p className="text-gray-400 mb-6">
            {new Date(showtime.startTime).toLocaleString([], { dateStyle: 'full', timeStyle: 'short' })}
        </p>
        
        <div className="border-t border-gray-700 my-4"></div>

        <div className="flex justify-between items-center mb-2">
            <p className="text-lg text-gray-300">Selected Seats:</p>
            <p className="text-lg font-bold text-blue-300">{selectedSeats.join(', ')}</p>
        </div>
        <div className="flex justify-between items-center">
            <p className="text-xl text-gray-300">Total Price:</p>
            <p className="text-2xl font-bold text-white">${totalPrice}</p>
        </div>
      </div>
      <div className="flex space-x-4">
        <button
            onClick={() => navigate(`/book/${showtimeId}`)}
            className="w-1/3 bg-gray-600 hover:bg-gray-700 text-white font-bold py-3 px-4 rounded-lg transition-colors"
            disabled={isPending}
        >
            Back
        </button>
        <button
            onClick={handleConfirmBooking}
            className="w-2/3 bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-lg transition-colors disabled:bg-gray-600"
            disabled={isPending}
        >
            {isPending ? 'Confirming...' : 'Confirm & Pay'}
        </button>
      </div>
    </div>
  );
};

export default BookingConfirmationScreen;