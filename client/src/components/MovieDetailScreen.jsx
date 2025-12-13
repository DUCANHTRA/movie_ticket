import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useMovies } from '../hooks/useMovie';
import { useShowtimesByMovie } from '../hooks/useShowtime';

const MovieDetailScreen = () => {
  const { id: movieId } = useParams();

  const { data: movie, isLoading: loadingMovie, isError: errorMovie } = useMovies(movieId);
  const { data: showtimes, isLoading: loadingShowtimes, isError: errorShowtimes } = useShowtimesByMovie(movieId);

  if (loadingMovie || loadingShowtimes) {
    return <div className="container mx-auto p-4 text-center">Loading...</div>;
  }

  if (errorMovie) {
    return <div className="container mx-auto p-4 text-center text-red-500">Error loading movie: {errorMovie.message}</div>;
  }

  if (errorShowtimes) {
    return <div className="container mx-auto p-4 text-center text-red-500">Error loading showtimes: {errorShowtimes.message}</div>;
  }

  return (
    <div className="container mx-auto p-4">
      <Link to="/" className="text-blue-400 hover:underline mb-4 inline-block">
        &larr; Back to Movies
      </Link>
      {movie && (
        <div className="bg-gray-800 rounded-lg shadow-lg overflow-hidden md:flex">
          <img src={movie.posterUrl} alt={movie.title} className="w-full md:w-1/3 object-cover" />
          <div className="p-6 md:w-2/3">
            <h1 className="text-3xl font-bold mb-2">{movie.title}</h1>
            <p className="text-gray-400 text-sm mb-4">
              {movie.duration} min | {movie.rating}
            </p>
            <p className="text-gray-300 mb-6">{movie.description}</p>

            <h2 className="text-2xl font-bold mb-4">Available Showtimes</h2>
            {showtimes && showtimes.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {showtimes.map((showtime) => (
                  <div key={showtime._id} className="bg-gray-700 p-4 rounded-lg">
                    <p className="text-lg font-semibold">{showtime.theater} - Room {showtime.roomNumber}</p>
                    <p className="text-gray-300">
                      {new Date(showtime.startTime).toLocaleString()}
                    </p>
                    <Link
                      to={`/book/${showtime._id}`}
                      className="mt-3 inline-block bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
                    >
                      Select Seats
                    </Link>
                  </div>
                ))}
              </div>
            ) : (
              <p>No showtimes available for this movie.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default MovieDetailScreen;