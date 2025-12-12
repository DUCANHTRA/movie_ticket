import React from 'react';
import { useMovies } from '../hooks/useMovie';
import { Link } from 'react-router-dom';

const MovieCard = ({ movie }) => {
  return (
    <div className="bg-gray-800 rounded-lg shadow-md overflow-hidden">
      <img src={movie.posterUrl} alt={movie.title} className="w-full h-64 object-cover" />
      <div className="p-4">
        <h3 className="text-xl font-bold mb-2">{movie.title}</h3>
        <p className="text-gray-400 text-sm mb-2">{movie.duration} min | {movie.rating}</p>
        <Link to={`/movie/${movie._id}`} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded">
          View Showtimes
        </Link>
      </div>
    </div>
  );
};

const HomeScreen = () => {
  const { data: movies, isLoading, isError, error } = useMovies();

  if (isLoading) {
    return <div className="container mx-auto p-4 text-center">Loading movies...</div>;
  }

  if (isError) {
    return <div className="container mx-auto p-4 text-center text-red-500">Error: {error.message}</div>;
  }

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-6 text-center">Current Movies</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {movies.map((movie) => (
          <MovieCard key={movie._id} movie={movie} />
        ))}
      </div>
    </div>
  );
};

export default HomeScreen;