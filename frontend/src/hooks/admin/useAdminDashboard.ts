import { useQuery } from '@tanstack/react-query';
import adminApi from '@/lib/adminAxios';
import { ApiResponse, Booking } from '@/types';

export interface DashboardStats {
  bookings: {
    total: number;
    new: number;
    contacted: number;
    confirmed: number;
    completed: number;
    cancelled: number;
  };
  menu: {
    total: number;
    unavailable: number;
  };
  totalTestimonials: number;
  recentBookings: Booking[];
}

export function useAdminDashboard() {
  return useQuery({
    queryKey: ['admin', 'dashboard'],
    queryFn: async () => {
      const { data } = await adminApi.get<ApiResponse<DashboardStats>>('/admin/dashboard');
      return data.data!;
    },
    refetchInterval: 60_000,
  });
}
