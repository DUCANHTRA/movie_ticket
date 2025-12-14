import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getAdminMoviesApi, createMovieApi, updateMovieApi, deleteMovieApi } from '../../api/adminApi';

export const useGetAdminMovies = (token) => {
  return useQuery({
    queryKey: ['adminMovies', token],
    queryFn: () => getAdminMoviesApi(token),
    enabled: !!token,
  });
};

export const useCreateMovie = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ movieData, token }) => createMovieApi(movieData, token),
    onSuccess: () => {
      queryClient.invalidateQueries(['adminMovies']);
    },
  });
};

export const useUpdateMovie = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ movieId, movieData, token }) => updateMovieApi(movieId, movieData, token),
    onSuccess: () => {
      queryClient.invalidateQueries(['adminMovies']);
    },
  });
};

export const useDeleteMovie = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ movieId, token }) => deleteMovieApi(movieId, token),
    onSuccess: () => {
      queryClient.invalidateQueries(['adminMovies']);
    },
    onError: (error) => {
      console.error("Error deleting movie:", error);
      // Optionally, show a toast notification or other UI feedback
    }
  });
};