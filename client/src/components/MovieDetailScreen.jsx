import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useMovieById } from '../hooks/useMovie';
import { useShowtimesByMovie } from '../hooks/useShowtime';

const MovieDetailScreen = () => {
  const { id: movieId } = useParams();

  const { data: movie, isLoading: loadingMovie, isError: errorMovie } = useMovieById(movieId);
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
      <Link to="/" className="text-blue-400 hover:underline mb-6 inline-block">
        &larr; Back to All Movies
      </Link>
      {movie && (
        <div className="bg-gray-800 rounded-2xl shadow-xl overflow-hidden md:flex">
          <img
            src={
              movie.posterUrl && !movie.posterUrl.includes('example.com')
                ? movie.posterUrl
                : 'https://via.placeholder.com/300x450?text=No+Image+Available'
            }
            alt={movie.title}
            className="w-full md:w-1/3 object-cover"
          />
          <div className="p-8 md:p-10 md:w-2/3">
            <h1 className="text-4xl lg:text-5xl font-extrabold mb-3">{movie.title}</h1>
            <div className="flex items-center space-x-4 text-gray-400 mb-6">
                <span>{movie.duration} min</span>
                <span className="border-l border-gray-600 h-4"></span>
                <span>{movie.rating}</span>
            </div>
            <p className="text-gray-300 mb-8 text-lg leading-relaxed">{movie.description}</p>

            <h2 className="text-3xl font-bold mb-6">Available Showtimes</h2>
            {showtimes && showtimes.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {showtimes.map((showtime) => (
                  <div key={showtime._id} className="bg-gray-700/50 p-5 rounded-lg transform hover:bg-gray-700 transition-colors duration-300">
                    <p className="text-xl font-semibold">{showtime.theater}</p>
                    <p className="text-gray-400 mb-3">Room {showtime.roomNumber}</p>
                    <p className="text-lg font-medium text-blue-300 mb-4">
                      {new Date(showtime.startTime).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}
                    </p>
                    <Link
                      to={`/book/${showtime._id}`}
                      className="w-full text-center bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300 block"
                    >
                      Select Seats
                    </Link>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-400">No showtimes available for this movie at the moment.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default MovieDetailScreen;