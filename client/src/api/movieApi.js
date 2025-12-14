const API_URL = `${import.meta.env.VITE_API_URL}/api/movies`;

const getMovies = async () => {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error('Failed to fetch movies');
  }
  return response.json();
};

const getMovieById = async (movieId) => {
  const response = await fetch(`${API_URL}/${movieId}`);
  if (!response.ok) {
    throw new Error('Failed to fetch movie');
  }
  return response.json();
};

const addMovie = async (movieData, token) => {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(movieData),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || 'Failed to add movie');
  }

  return response.json();
};

export { getMovies, getMovieById, addMovie };