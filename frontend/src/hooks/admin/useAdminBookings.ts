import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import adminApi from '@/lib/adminAxios';
import { ApiResponse, Booking, PaginatedResponse } from '@/types';
import toast from 'react-hot-toast';

interface BookingFilters {
  page?: number;
  limit?: number;
  status?: string;
}

export function useAdminBookings(filters: BookingFilters = {}) {
  return useQuery({
    queryKey: ['admin', 'bookings', filters],
    queryFn: async () => {
      const params = new URLSearchParams({
        limit: '20',
        ...Object.fromEntries(
          Object.entries(filters).filter(([, v]) => v !== undefined && v !== '').map(([k, v]) => [k, String(v)])
        ),
      });
      const { data } = await adminApi.get<PaginatedResponse<Booking>>(`/bookings?${params}`);
      return data;
    },
  });
}

export function useUpdateBookingStatus() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      const { data } = await adminApi.patch<ApiResponse<Booking>>(`/bookings/${id}/status`, { status });
      return data.data!;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['admin', 'bookings'] });
      qc.invalidateQueries({ queryKey: ['admin', 'dashboard'] });
      toast.success('Booking status updated!');
    },
    onError: (e: Error) => toast.error(e.message),
  });
}

export function useUpdateBookingNotes() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, adminNotes }: { id: string; adminNotes: string }) => {
      const { data } = await adminApi.patch<ApiResponse<Booking>>(`/bookings/${id}/notes`, { adminNotes });
      return data.data!;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['admin', 'bookings'] });
      toast.success('Notes saved.');
    },
    onError: (e: Error) => toast.error(e.message),
  });
}
