import React, { useState, useEffect } from 'react';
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
  const [seatLayout, setSeatLayout] = useState(''); // Represent as JSON string
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (showtime) {
      setMovieId(showtime.movieId._id);
      setTheater(showtime.theater);
      setRoomNumber(showtime.roomNumber);
      setStartTime(new Date(showtime.startTime).toISOString().slice(0, 16)); // Format for datetime-local input
      setSeatLayout(JSON.stringify(showtime.seatLayout, null, 2));
    } else {
      setMovieId('');
      setTheater('');
      setRoomNumber('');
      setStartTime('');
      setSeatLayout(`[
        [0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0, 0]
      ]`); // Default 5x8 empty layout
    }
  }, [showtime]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    try {
      const parsedSeatLayout = JSON.parse(seatLayout);
      if (!Array.isArray(parsedSeatLayout) || !parsedSeatLayout.every(row => Array.isArray(row) && row.every(seat => typeof seat === 'number'))) {
        setMessage('Seat Layout must be a valid JSON array of arrays of numbers (0 or 1).');
        return;
      }

      const showtimeData = {
        movieId,
        theater,
        roomNumber: Number(roomNumber),
        startTime: new Date(startTime).toISOString(),
        seatLayout: parsedSeatLayout,
      };

      if (showtime) {
        await updateShowtime({ showtimeId: showtime._id, showtimeData, token: user?.token });
        setMessage('Showtime updated successfully!');
      } else {
        await createShowtime({ showtimeData, token: user?.token });
        setMessage('Showtime created successfully!');
      }
      onClose();
    } catch (err) {
      setMessage(err.response?.data?.message || err.message || 'An error occurred. Check seat layout JSON format.');
    }
  };

  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-75 flex items-center justify-center z-50">
      <div className="bg-gray-800 p-8 rounded-lg shadow-xl w-full max-w-2xl relative">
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
          <div>
            <label htmlFor="seatLayout" className="block text-sm font-medium text-gray-300">Seat Layout (JSON Array of Arrays)</label>
            <textarea
              id="seatLayout"
              value={seatLayout}
              onChange={(e) => setSeatLayout(e.target.value)}
              rows="8"
              className="mt-1 block w-full rounded-md bg-gray-700 border-gray-600 text-white shadow-sm focus:border-blue-500 focus:ring-blue-500 font-mono"
              required
            ></textarea>
            <p className="text-sm text-gray-400 mt-1">
              Example: <code>[[0,0,0],[0,0,0]]</code> (0 = available, 1 = booked).
            </p>
          </div>
          <div className="flex justify-end space-x-3">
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
