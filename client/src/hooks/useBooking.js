import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { createBooking, getUserBookings } from '../api/bookingApi';

export const useCreateBooking = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ bookingData, token }) => createBooking(bookingData, token),
    onSuccess: () => {
      queryClient.invalidateQueries(['userBookings']);
    },
    onError: (error) => {
      console.error('Failed to create booking:', error.message);
    },
  });
};

export const useUserBookings = (token) => {
  return useQuery({
    queryKey: ['userBookings', token],
    queryFn: () => getUserBookings(token),
    enabled: !!token, // Only fetch if token is available
  });
};