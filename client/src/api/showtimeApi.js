const API_URL = `${import.meta.env.VITE_API_URL}/api/showtimes`;

const getShowtimesByMovieId = async (movieId) => {
  const response = await fetch(`${API_URL}/movie/${movieId}`);
  if (!response.ok) {
    throw new Error('Failed to fetch showtimes');
  }
  return response.json();
};

const getShowtimeById = async (showtimeId) => {
  const response = await fetch(`${API_URL}/single/${showtimeId}`);
  if (!response.ok) {
    throw new Error('Failed to fetch showtime');
  }
  return response.json();
};

const addShowtime = async (showtimeData, token) => {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(showtimeData),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || 'Failed to add showtime');
  }

  return response.json();
};

export { getShowtimesByMovieId, getShowtimeById, addShowtime };