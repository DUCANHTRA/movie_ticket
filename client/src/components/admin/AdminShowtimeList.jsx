import React, { useState } from 'react';
import { useGetAdminShowtimes, useDeleteShowtime } from '../../hooks/admin/useAdminShowtimes';
import { useGetAdminMovies } from '../../hooks/admin/useAdminMovies'; // To get movie titles for display/selection
import useAppStore from '../../store/store';
import AdminShowtimeForm from './AdminShowtimeForm'; // Assuming you will create this component

const AdminShowtimeList = () => {
  const user = useAppStore((state) => state.user);
  const { data: showtimes, isLoading, isError, error, refetch } = useGetAdminShowtimes(user?.token);
  const { mutate: deleteShowtime } = useDeleteShowtime();
  const { data: movies, isLoading: moviesLoading } = useGetAdminMovies(user?.token);

  const [showForm, setShowForm] = useState(false);
  const [editingShowtime, setEditingShowtime] = useState(null);

  const handleDelete = async (showtimeId) => {
    if (window.confirm('Are you sure you want to delete this showtime? This cannot be undone.')) {
      await deleteShowtime({ showtimeId, token: user?.token });
      refetch();
    }
  };

  const handleEdit = (showtime) => {
    setEditingShowtime(showtime);
    setShowForm(true);
  };

  const handleCreateNew = () => {
    setEditingShowtime(null);
    setShowForm(true);
  };

  if (isLoading || moviesLoading) return <div className="text-center py-4">Loading showtimes...</div>;
  if (isError) return <div className="text-center py-4 text-red-500">Error: {error.message}</div>;

  return (
    <div className="container mx-auto p-4">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold">Showtime Management</h2>
        <button
          onClick={handleCreateNew}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition-colors"
        >
          Add New Showtime
        </button>
      </div>

      {showForm && (
        <AdminShowtimeForm
          showtime={editingShowtime}
          movies={movies} // Pass movies for dropdown selection
          onClose={() => {
            setShowForm(false);
            setEditingShowtime(null);
            refetch();
          }}
        />
      )}

      {showtimes.length === 0 ? (
        <p className="text-center text-gray-400">No showtimes found.</p>
      ) : (
        <div className="bg-gray-800 rounded-lg shadow-xl overflow-hidden">
          <table className="min-w-full leading-normal">
            <thead>
              <tr className="bg-gray-700 text-gray-300 uppercase text-sm font-semibold">
                <th className="px-5 py-3 border-b-2 border-gray-600 text-left">Movie</th>
                <th className="px-5 py-3 border-b-2 border-gray-600 text-left">Theater</th>
                <th className="px-5 py-3 border-b-2 border-gray-600 text-left">Room</th>
                <th className="px-5 py-3 border-b-2 border-gray-600 text-left">Time</th>
                <th className="px-5 py-3 border-b-2 border-gray-600 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {showtimes.map((showtime) => (
                <tr key={showtime._id} className="hover:bg-gray-700 transition-colors duration-150">
                  <td className="px-5 py-5 border-b border-gray-700 text-sm">
                    <p className="text-white whitespace-no-wrap">{showtime.movieId.title}</p>
                  </td>
                  <td className="px-5 py-5 border-b border-gray-700 text-sm">
                    <p className="text-white whitespace-no-wrap">{showtime.theater}</p>
                  </td>
                  <td className="px-5 py-5 border-b border-gray-700 text-sm">
                    <p className="text-white whitespace-no-wrap">{showtime.roomNumber}</p>
                  </td>
                  <td className="px-5 py-5 border-b border-gray-700 text-sm">
                    <p className="text-white whitespace-no-wrap">
                      {new Date(showtime.startTime).toLocaleString()}
                    </p>
                  </td>
                  <td className="px-5 py-5 border-b border-gray-700 text-sm text-center">
                    <button
                      onClick={() => handleEdit(showtime)}
                      className="text-indigo-600 hover:text-indigo-900 mr-4"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(showtime._id)}
                      className="text-red-600 hover:text-red-900"
                    >
                      Delete
                    </button>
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

export default AdminShowtimeList;
