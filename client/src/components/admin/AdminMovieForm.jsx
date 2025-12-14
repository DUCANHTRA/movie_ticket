import React, { useState, useEffect } from 'react';
import { useCreateMovie, useUpdateMovie } from '../../hooks/admin/useAdminMovies';
import useAppStore from '../../store/store';

const AdminMovieForm = ({ movie, onClose }) => {
  const user = useAppStore((state) => state.user);
  const { mutate: createMovie, isPending: isCreating } = useCreateMovie();
  const { mutate: updateMovie, isPending: isUpdating } = useUpdateMovie();

  const [title, setTitle] = useState('');
  const [posterUrl, setPosterUrl] = useState('');
  const [duration, setDuration] = useState('');
  const [rating, setRating] = useState('');
  const [description, setDescription] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (movie) {
      setTitle(movie.title);
      setPosterUrl(movie.posterUrl);
      setDuration(movie.duration);
      setRating(movie.rating);
      setDescription(movie.description);
    } else {
      setTitle('');
      setPosterUrl('');
      setDuration('');
      setRating('');
      setDescription('');
    }
  }, [movie]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    const movieData = {
      title,
      posterUrl,
      duration: Number(duration),
      rating,
      description,
    };

    try {
      if (movie) {
        await updateMovie({ movieId: movie._id, movieData, token: user?.token });
        setMessage('Movie updated successfully!');
      } else {
        await createMovie({ movieData, token: user?.token });
        setMessage('Movie created successfully!');
      }
      onClose();
    } catch (err) {
      setMessage(err.response?.data?.message || err.message || 'An error occurred');
    }
  };

  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-75 flex items-center justify-center z-50">
      <div className="bg-gray-800 p-8 rounded-lg shadow-xl w-full max-w-lg relative">
        <h3 className="text-2xl font-bold mb-6 text-white">{movie ? 'Edit Movie' : 'Add New Movie'}</h3>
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
            <label htmlFor="title" className="block text-sm font-medium text-gray-300">Title</label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="mt-1 block w-full rounded-md bg-gray-700 border-gray-600 text-white shadow-sm focus:border-blue-500 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label htmlFor="posterUrl" className="block text-sm font-medium text-gray-300">Poster URL</label>
            <input
              type="text"
              id="posterUrl"
              value={posterUrl}
              onChange={(e) => setPosterUrl(e.target.value)}
              className="mt-1 block w-full rounded-md bg-gray-700 border-gray-600 text-white shadow-sm focus:border-blue-500 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label htmlFor="duration" className="block text-sm font-medium text-gray-300">Duration (minutes)</label>
            <input
              type="number"
              id="duration"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="mt-1 block w-full rounded-md bg-gray-700 border-gray-600 text-white shadow-sm focus:border-blue-500 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label htmlFor="rating" className="block text-sm font-medium text-gray-300">Rating</label>
            <input
              type="text"
              id="rating"
              value={rating}
              onChange={(e) => setRating(e.target.value)}
              className="mt-1 block w-full rounded-md bg-gray-700 border-gray-600 text-white shadow-sm focus:border-blue-500 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-300">Description</label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows="3"
              className="mt-1 block w-full rounded-md bg-gray-700 border-gray-600 text-white shadow-sm focus:border-blue-500 focus:ring-blue-500"
              required
            ></textarea>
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
              {isCreating || isUpdating ? 'Saving...' : 'Save Movie'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminMovieForm;
