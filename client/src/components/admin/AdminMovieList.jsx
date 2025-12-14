import React, { useState } from 'react';
import { useGetAdminMovies, useDeleteMovie } from '../../hooks/admin/useAdminMovies';
import useAppStore from '../../store/store';
import AdminMovieForm from './AdminMovieForm'; // Assuming you will create this component

const AdminMovieList = () => {
  const user = useAppStore((state) => state.user);
  const { data: movies, isLoading, isError, error, refetch } = useGetAdminMovies(user?.token);
  const { mutate: deleteMovie } = useDeleteMovie();

  const [showForm, setShowForm] = useState(false);
  const [editingMovie, setEditingMovie] = useState(null);

  const handleDelete = async (movieId) => {
    if (window.confirm('Are you sure you want to delete this movie?')) {
      await deleteMovie({ movieId, token: user?.token });
      refetch();
    }
  };

  const handleEdit = (movie) => {
    setEditingMovie(movie);
    setShowForm(true);
  };

  const handleCreateNew = () => {
    setEditingMovie(null);
    setShowForm(true);
  };

  if (isLoading) return <div className="text-center py-4">Loading movies...</div>;
  if (isError) return <div className="text-center py-4 text-red-500">Error: {error.message}</div>;

  return (
    <div className="container mx-auto p-4">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold">Movie Management</h2>
        <button
          onClick={handleCreateNew}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition-colors"
        >
          Add New Movie
        </button>
      </div>

      {showForm && (
        <AdminMovieForm
          movie={editingMovie}
          onClose={() => {
            setShowForm(false);
            setEditingMovie(null);
            refetch();
          }}
        />
      )}

      {movies.length === 0 ? (
        <p className="text-center text-gray-400">No movies found.</p>
      ) : (
        <div className="bg-gray-800 rounded-lg shadow-xl overflow-hidden">
          <table className="min-w-full leading-normal">
            <thead>
              <tr className="bg-gray-700 text-gray-300 uppercase text-sm font-semibold">
                <th className="px-5 py-3 border-b-2 border-gray-600 text-left">Title</th>
                <th className="px-5 py-3 border-b-2 border-gray-600 text-left">Rating</th>
                <th className="px-5 py-3 border-b-2 border-gray-600 text-left">Duration</th>
                <th className="px-5 py-3 border-b-2 border-gray-600 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {movies.map((movie) => (
                <tr key={movie._id} className="hover:bg-gray-700 transition-colors duration-150">
                  <td className="px-5 py-5 border-b border-gray-700 text-sm">
                    <p className="text-white whitespace-no-wrap">{movie.title}</p>
                  </td>
                  <td className="px-5 py-5 border-b border-gray-700 text-sm">
                    <p className="text-white whitespace-no-wrap">{movie.rating}</p>
                  </td>
                  <td className="px-5 py-5 border-b border-gray-700 text-sm">
                    <p className="text-white whitespace-no-wrap">{movie.duration} min</p>
                  </td>
                  <td className="px-5 py-5 border-b border-gray-700 text-sm text-center">
                    <button
                      onClick={() => handleEdit(movie)}
                      className="text-indigo-600 hover:text-indigo-900 mr-4"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(movie._id)}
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

export default AdminMovieList;
