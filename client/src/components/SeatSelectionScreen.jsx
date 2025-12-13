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

    let seatClass = 'w-10 h-10 flex items-center justify-center m-1 rounded-md text-xs font-semibold';
    if (isBooked) {
      seatClass += ' bg-gray-600 text-gray-400 cursor-not-allowed'; // Booked
    } else if (isSelected) {
      seatClass += ' bg-blue-500 text-white ring-2 ring-blue-300 cursor-pointer'; // Selected
    } else {
      seatClass += ' bg-gray-200 text-gray-800 hover:bg-green-400 cursor-pointer'; // Available
    }

    return (
      <div
        key={`${row}-${col}`}
        className={seatClass}
        onClick={() => handleSeatClick(row, col, isBooked)}
        title={`Seat ${seatName}`}
      >
        {/* Only show seat name on larger seats if needed, or keep it simple */}
      </div>
    );
  };
  
  const SeatLegend = () => (
    <div className="flex justify-center space-x-6 my-6 text-sm">
        <div className="flex items-center">
            <div className="w-5 h-5 bg-gray-200 rounded-md mr-2"></div>
            <span>Available</span>
        </div>
        <div className="flex items-center">
            <div className="w-5 h-5 bg-blue-500 rounded-md mr-2"></div>
            <span>Selected</span>
        </div>
        <div className="flex items-center">
            <div className="w-5 h-5 bg-gray-600 rounded-md mr-2"></div>
            <span>Booked</span>
        </div>
    </div>
  );

  return (
    <div className="container mx-auto p-4">
      <div className="text-center mb-6">
        <h2 className="text-3xl font-bold">Select Your Seats</h2>
        <p className="text-lg text-gray-300">{showtime.movieId.title}</p>
        <p className="text-gray-400">
          {showtime.theater} - Room {showtime.roomNumber} | {new Date(showtime.startTime).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}
        </p>
      </div>

      <div className="bg-gray-800 p-4 md:p-8 rounded-2xl shadow-lg mb-6">
        <div className="w-full h-2 bg-white rounded-full mb-2 shadow-lg shadow-white/20"></div>
        <h3 className="text-sm font-bold mb-6 text-center text-gray-300 tracking-widest">SCREEN</h3>
        
        <div className="flex flex-col items-center gap-2">
          {showtime.seatLayout.map((row, rowIndex) => (
            <div key={rowIndex} className="flex justify-center gap-2">
              {row.map((seatValue, colIndex) =>
                renderSeat(seatValue, rowIndex, colIndex)
              )}
            </div>
          ))}
        </div>
        <SeatLegend />
      </div>

      <div className="bg-gray-800 p-6 rounded-2xl shadow-lg">
        <h3 className="text-2xl font-bold mb-3">Your Selection</h3>
        <div className="min-h-[3rem] mb-4">
            <p className="text-lg text-blue-300 font-semibold">
            {selectedSeats.length > 0 ? selectedSeats.join(', ') : 'No seats selected'}
            </p>
        </div>
        <button
          onClick={proceedToBooking}
          className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-lg transition-colors duration-300 disabled:bg-gray-600 disabled:cursor-not-allowed"
          disabled={selectedSeats.length === 0}
        >
          Proceed to Booking (${selectedSeats.length * 10})
        </button>
      </div>
    </div>
  );
};

export default SeatSelectionScreen;