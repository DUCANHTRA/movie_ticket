import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getShowtimesByMovieId, getShowtimeById, addShowtime } from '../api/showtimeApi';

export const useShowtimesByMovie = (movieId) => {
  return useQuery({
    queryKey: ['showtimes', movieId],
    queryFn: () => getShowtimesByMovieId(movieId),
    enabled: !!movieId,
  });
};

export const useShowtime = (showtimeId) => {
  return useQuery({
    queryKey: ['showtime', showtimeId],
    queryFn: () => getShowtimeById(showtimeId),
    enabled: !!showtimeId,
  });
};

export const useAddShowtime = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ showtimeData, token }) => addShowtime(showtimeData, token),
    onSuccess: () => {
      queryClient.invalidateQueries(['showtimes']);
    },
    onError: (error) => {
      console.error('Failed to add showtime:', error.message);
    },
  });
};