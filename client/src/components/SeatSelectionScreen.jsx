import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useShowtime } from '../hooks/useShowtime';
import useAppStore from '../store/store';

const SeatSelectionScreen = () => {
  const { id: showtimeId } = useParams();
  const navigate = useNavigate();

  const { data: showtime, isLoading, isError, error } = useShowtime(showtimeId);
  const { selectedSeats, addSelectedSeat, removeSelectedSeat, clearSelectedSeats } = useAppStore();

  useEffect(() => {
    clearSelectedSeats();
  }, [clearSelectedSeats]);

  if (isLoading) {
    return <div className="container mx-auto p-4 text-center">Loading showtime...</div>;
  }

  if (isError) {
    return <div className="container mx-auto p-4 text-center text-red-500">Error: {error.message}</div>;
  }

  if (!showtime) {
    return <div className="container mx-auto p-4 text-center">Showtime not found.</div>;
  }

  const handleSeatClick = (row, col, isBooked) => {
    if (isBooked) {
      // Cannot select already booked seats
      return;
    }

    const seatName = `${String.fromCharCode(65 + row)}${col + 1}`;
    if (selectedSeats.includes(seatName)) {
      removeSelectedSeat(seatName);
    } else {
      addSelectedSeat(seatName);
    }
  };

  const proceedToBooking = () => {
    if (selectedSeats.length > 0) {
      navigate(`/confirm-booking/${showtimeId}`);
    } else {
      alert('Please select at least one seat.');
    }
  };

  const renderSeat = (seatValue, row, col) => {
    const seatName = `${String.fromCharCode(65 + row)}${col + 1}`;
    const isBooked = seatValue === 1;
    const isSelected = selectedSeats.includes(seatName);

    let seatClass = 'w-8 h-8 flex items-center justify-center m-1 rounded cursor-pointer';
    if (isBooked) {
      seatClass += ' bg-red-500 cursor-not-allowed'; // Booked seats are red and not clickable
    } else if (isSelected) {
      seatClass += ' bg-blue-500'; // Selected seats are blue
    } else {
      seatClass += ' bg-green-500 hover:bg-green-600'; // Available seats are green
    }

    return (
      <div
        key={`${row}-${col}`}
        className={seatClass}
        onClick={() => handleSeatClick(row, col, isBooked)}
      >
        {seatName}
      </div>
    );
  };

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Select Your Seats for {showtime.movieId.title}</h2>
      <p className="mb-4">
        {showtime.theater} - Room {showtime.roomNumber} | {new Date(showtime.startTime).toLocaleString()}
      </p>

      <div className="bg-gray-700 p-6 rounded-lg shadow-md mb-6">
        <h3 className="text-xl font-bold mb-4 text-center">Screen This Way</h3>
        <div className="bg-gray-900 h-10 w-full mb-8 flex items-center justify-center rounded-b-lg">
          <p className="text-gray-400">Screen</p>
        </div>

        <div className="flex flex-col items-center">
          {showtime.seatLayout.map((row, rowIndex) => (
            <div key={rowIndex} className="flex justify-center">
              {row.map((seatValue, colIndex) =>
                renderSeat(seatValue, rowIndex, colIndex)
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gray-700 p-4 rounded-lg shadow-md">
        <h3 className="text-xl font-bold mb-2">Selected Seats:</h3>
        <p className="mb-4">
          {selectedSeats.length > 0 ? selectedSeats.join(', ') : 'No seats selected'}
        </p>
        <button
          onClick={proceedToBooking}
          className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded"
          disabled={selectedSeats.length === 0}
        >
          Proceed to Booking
        </button>
      </div>
    </div>
  );
};

export default SeatSelectionScreen;