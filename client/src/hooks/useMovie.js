import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getMovies, addMovie } from '../api/movieApi';

export const useMovies = () => {
  return useQuery({
    queryKey: ['movies'],
    queryFn: getMovies,
  });
};

export const useAddMovie = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ movieData, token }) => addMovie(movieData, token),
    onSuccess: () => {
      queryClient.invalidateQueries(['movies']);
    },
    onError: (error) => {
      console.error('Failed to add movie:', error.message);
    },
  });
};