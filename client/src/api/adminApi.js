const ADMIN_API_URL = `${import.meta.env.VITE_API_URL}/api/admin`;

// Movies API Calls
const getAdminMoviesApi = async (token) => {
  const response = await fetch(`${ADMIN_API_URL}/movies`, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || 'Failed to fetch admin movies');
  }
  return response.json();
};

const createMovieApi = async (movieData, token) => {
  const response = await fetch(`${ADMIN_API_URL}/movies`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(movieData),
  });
  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || 'Failed to create movie');
  }
  return response.json();
};

const updateMovieApi = async (movieId, movieData, token) => {
  const response = await fetch(`${ADMIN_API_URL}/movies/${movieId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(movieData),
  });
  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || 'Failed to update movie');
  }
  return response.json();
};

const deleteMovieApi = async (movieId, token) => {
  const response = await fetch(`${ADMIN_API_URL}/movies/${movieId}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || 'Failed to delete movie');
  }
  return response.json();
};

// Showtimes API Calls
const getAdminShowtimesApi = async (token) => {
  const response = await fetch(`${ADMIN_API_URL}/showtimes`, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || 'Failed to fetch admin showtimes');
  }
  return response.json();
};

const createShowtimeApi = async (showtimeData, token) => {
  const response = await fetch(`${ADMIN_API_URL}/showtimes`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(showtimeData),
  });
  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || 'Failed to create showtime');
  }
  return response.json();
};

const updateShowtimeApi = async (showtimeId, showtimeData, token) => {
  const response = await fetch(`${ADMIN_API_URL}/showtimes/${showtimeId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(showtimeData),
  });
  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || 'Failed to update showtime');
  }
  return response.json();
};

const deleteShowtimeApi = async (showtimeId, token) => {
  const response = await fetch(`${ADMIN_API_URL}/showtimes/${showtimeId}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || 'Failed to delete showtime');
  }
  return response.json();
};

// Bookings API Calls
const getAdminBookingsApi = async (token) => {
  const response = await fetch(`${ADMIN_API_URL}/bookings`, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || 'Failed to fetch admin bookings');
  }
  return response.json();
};

export {
  getAdminMoviesApi,
  createMovieApi,
  updateMovieApi,
  deleteMovieApi,
  getAdminShowtimesApi,
  createShowtimeApi,
  updateShowtimeApi,
  deleteShowtimeApi,
  getAdminBookingsApi,
};
