import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getAdminShowtimesApi, createShowtimeApi, updateShowtimeApi, deleteShowtimeApi } from '../../api/adminApi';

export const useGetAdminShowtimes = (token) => {
  return useQuery({
    queryKey: ['adminShowtimes', token],
    queryFn: () => getAdminShowtimesApi(token),
    enabled: !!token,
  });
};

export const useCreateShowtime = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ showtimeData, token }) => createShowtimeApi(showtimeData, token),
    onSuccess: () => {
      queryClient.invalidateQueries(['adminShowtimes']);
      queryClient.invalidateQueries(['showtimes']); // Invalidate public showtimes as well
    },
  });
};

export const useUpdateShowtime = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ showtimeId, showtimeData, token }) => updateShowtimeApi(showtimeId, showtimeData, token),
    onSuccess: () => {
      queryClient.invalidateQueries(['adminShowtimes']);
      queryClient.invalidateQueries(['showtimes']); // Invalidate public showtimes as well
    },
  });
};

export const useDeleteShowtime = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ showtimeId, token }) => deleteShowtimeApi(showtimeId, token),
    onSuccess: () => {
      queryClient.invalidateQueries(['adminShowtimes']);
      queryClient.invalidateQueries(['showtimes']); // Invalidate public showtimes as well
    },
    onError: (error) => {
      console.error("Error deleting showtime:", error);
      // Optionally, show a toast notification or other UI feedback
    }
  });
};