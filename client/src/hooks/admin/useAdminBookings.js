import { useQuery } from '@tanstack/react-query';
import { getAdminBookingsApi } from '../../api/adminApi';

export const useGetAdminBookings = (token) => {
  return useQuery({
    queryKey: ['adminBookings', token],
    queryFn: () => getAdminBookingsApi(token),
    enabled: !!token,
  });
};
