import React from 'react';
import { useMovies } from '../hooks/useMovie';
import { Link } from 'react-router-dom';

const MovieCard = ({ movie }) => {
  return (
    <div className="bg-gray-800 rounded-xl shadow-lg overflow-hidden transform hover:-translate-y-1 transition-transform duration-300">
      <div className="relative">
        <img src={movie.posterUrl} alt={movie.title} className="w-full h-80 object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
      </div>
      <div className="p-5">
        <h3 className="text-xl font-bold mb-2 truncate">{movie.title}</h3>
        <p className="text-gray-400 text-sm mb-4">{movie.duration} min | {movie.rating}</p>
        <Link to={`/movie/${movie._id}`} className="w-full text-center bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300 block">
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
      <h2 className="text-4xl font-extrabold mb-8 text-center text-white">Now Showing</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {movies.map((movie) => (
          <MovieCard key={movie._id} movie={movie} />
        ))}
      </div>
    </div>
  );
};

export default HomeScreen;