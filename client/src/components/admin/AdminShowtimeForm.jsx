import React, { useState, useEffect, useCallback } from 'react';
import { useCreateShowtime, useUpdateShowtime } from '../../hooks/admin/useAdminShowtimes';
import useAppStore from '../../store/store';

const AdminShowtimeForm = ({ showtime, movies, onClose }) => {
  const user = useAppStore((state) => state.user);
  const { mutate: createShowtime, isPending: isCreating } = useCreateShowtime();
  const { mutate: updateShowtime, isPending: isUpdating } = useUpdateShowtime();

  const [movieId, setMovieId] = useState('');
  const [theater, setTheater] = useState('');
  const [roomNumber, setRoomNumber] = useState('');
  const [startTime, setStartTime] = useState('');
  const [message, setMessage] = useState('');

  // Seat layout state
  const [seatLayout, setSeatLayout] = useState([]);
  const [numRows, setNumRows] = useState(5);
  const [numCols, setNumCols] = useState(8);

  // Helper to initialize a new empty seat layout
  const createEmptySeatLayout = useCallback((rows, cols) => {
    return Array.from({ length: rows }, () => Array.from({ length: cols }, () => 0));
  }, []);

  useEffect(() => {
    if (showtime) {
      setMovieId(showtime.movieId._id);
      setTheater(showtime.theater);
      setRoomNumber(showtime.roomNumber);
      setStartTime(new Date(showtime.startTime).toISOString().slice(0, 16));
      setSeatLayout(showtime.seatLayout);
      setNumRows(showtime.seatLayout.length);
      setNumCols(showtime.seatLayout[0]?.length || 0);
    } else {
      setMovieId('');
      setTheater('');
      setRoomNumber('');
      setStartTime('');
      setSeatLayout(createEmptySeatLayout(5, 8)); // Default 5x8
      setNumRows(5);
      setNumCols(8);
    }
  }, [showtime, createEmptySeatLayout]);

  const handleSeatClick = (rowIndex, colIndex) => {
    const newLayout = seatLayout.map((row, rIdx) =>
      row.map((seat, cIdx) => {
        if (rIdx === rowIndex && cIdx === colIndex) {
          return seat === 0 ? 1 : 0; // Toggle between available (0) and booked (1)
        }
        return seat;
      })
    );
    setSeatLayout(newLayout);
  };

  const handleResizeGrid = () => {
    if (numRows > 0 && numCols > 0) {
      const newLayout = createEmptySeatLayout(numRows, numCols);
      setSeatLayout(newLayout);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    if (seatLayout.length === 0 || seatLayout[0].length === 0) {
      setMessage('Seat layout cannot be empty. Please define rows and columns.');
      return;
    }

    const showtimeData = {
      movieId,
      theater,
      roomNumber: Number(roomNumber),
      startTime: new Date(startTime).toISOString(),
      seatLayout,
    };

    try {
      if (showtime) {
        await updateShowtime({ showtimeId: showtime._id, showtimeData, token: user?.token });
        setMessage('Showtime updated successfully!');
      } else {
        await createShowtime({ showtimeData, token: user?.token });
        setMessage('Showtime created successfully!');
      }
      onClose();
    } catch (err) {
      setMessage(err.response?.data?.message || err.message || 'An error occurred.');
    }
  };

  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-75 flex items-center justify-center z-50">
      <div className="bg-gray-800 p-8 rounded-lg shadow-xl w-full max-w-4xl relative">
        <h3 className="text-2xl font-bold mb-6 text-white">{showtime ? 'Edit Showtime' : 'Add New Showtime'}</h3>
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white text-xl"
        >
          &times;
        </button>
        {message && (
          <div className={`p-3 mb-4 rounded-lg ${message.includes('successfully') ? 'bg-green-500/20 text-green-300' : 'bg-red-500/20 text-red-300'}`}>
            {message}
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="movieId" className="block text-sm font-medium text-gray-300">Movie</label>
            <select
              id="movieId"
              value={movieId}
              onChange={(e) => setMovieId(e.target.value)}
              className="mt-1 block w-full rounded-md bg-gray-700 border-gray-600 text-white shadow-sm focus:border-blue-500 focus:ring-blue-500"
              required
            >
              <option value="">Select a Movie</option>
              {movies && movies.map((mov) => (
                <option key={mov._id} value={mov._id}>{mov.title}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="theater" className="block text-sm font-medium text-gray-300">Theater</label>
            <input
              type="text"
              id="theater"
              value={theater}
              onChange={(e) => setTheater(e.target.value)}
              className="mt-1 block w-full rounded-md bg-gray-700 border-gray-600 text-white shadow-sm focus:border-blue-500 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label htmlFor="roomNumber" className="block text-sm font-medium text-gray-300">Room Number</label>
            <input
              type="number"
              id="roomNumber"
              value={roomNumber}
              onChange={(e) => setRoomNumber(e.target.value)}
              className="mt-1 block w-full rounded-md bg-gray-700 border-gray-600 text-white shadow-sm focus:border-blue-500 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label htmlFor="startTime" className="block text-sm font-medium text-gray-300">Start Time</label>
            <input
              type="datetime-local"
              id="startTime"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              className="mt-1 block w-full rounded-md bg-gray-700 border-gray-600 text-white shadow-sm focus:border-blue-500 focus:ring-blue-500"
              required
            />
          </div>

          {/* Seat Layout Editor */}
          <div className="space-y-2">
            <h4 className="text-lg font-medium text-gray-300">Configure Seat Layout</h4>
            <div className="flex space-x-4 mb-4">
              <div>
                <label htmlFor="numRows" className="block text-sm font-medium text-gray-300">Rows</label>
                <input
                  type="number"
                  id="numRows"
                  value={numRows}
                  onChange={(e) => setNumRows(Number(e.target.value))}
                  min="1"
                  className="mt-1 block w-24 rounded-md bg-gray-700 border-gray-600 text-white shadow-sm focus:border-blue-500 focus:ring-blue-500"
                />
              </div>
              <div>
                <label htmlFor="numCols" className="block text-sm font-medium text-gray-300">Columns</label>
                <input
                  type="number"
                  id="numCols"
                  value={numCols}
                  onChange={(e) => setNumCols(Number(e.target.value))}
                  min="1"
                  className="mt-1 block w-24 rounded-md bg-gray-700 border-gray-600 text-white shadow-sm focus:border-blue-500 focus:ring-blue-500"
                />
              </div>
              <button
                type="button"
                onClick={handleResizeGrid}
                className="self-end px-4 py-2 bg-yellow-600 hover:bg-yellow-700 rounded-md text-white font-medium transition-colors"
              >
                Apply Size
              </button>
            </div>

            <div className="p-4 bg-gray-700 rounded-lg">
              <h5 className="text-center text-sm font-bold mb-4 text-gray-300">SCREEN</h5>
              <div className="w-full h-2 bg-white rounded-full mb-4 shadow-lg shadow-white/20"></div>

              <div className="flex flex-col items-center gap-1">
                {seatLayout.map((row, rowIndex) => (
                  <div key={rowIndex} className="flex justify-center gap-1">
                    {row.map((seat, colIndex) => (
                      <div
                        key={`${rowIndex}-${colIndex}`}
                        className={`w-8 h-8 flex items-center justify-center rounded-sm text-xs cursor-pointer
                          ${seat === 1 ? 'bg-red-500' : 'bg-green-500 hover:bg-green-600'}`}
                        onClick={() => handleSeatClick(rowIndex, colIndex)}
                        title={`Seat ${String.fromCharCode(65 + rowIndex)}${colIndex + 1}`}
                      >
                        {/* {String.fromCharCode(65 + rowIndex)}{colIndex + 1} */}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
              <div className="flex justify-center space-x-6 mt-4 text-sm">
                  <div className="flex items-center">
                      <div className="w-4 h-4 bg-green-500 rounded-sm mr-2"></div>
                      <span>Available</span>
                  </div>
                  <div className="flex items-center">
                      <div className="w-4 h-4 bg-red-500 rounded-sm mr-2"></div>
                      <span>Booked</span>
                  </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end space-x-3 mt-6">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-600 hover:bg-gray-700 rounded-md text-white font-medium transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-md text-white font-medium transition-colors disabled:opacity-50"
              disabled={isCreating || isUpdating}
            >
              {isCreating || isUpdating ? 'Saving...' : 'Save Showtime'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminShowtimeForm;
