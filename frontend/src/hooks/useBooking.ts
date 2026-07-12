import { useMutation } from '@tanstack/react-query';
import api from '@/lib/axios';
import { submitBookingToFormspreeDirect } from '@/lib/formspreeFallback';
import { ApiResponse, BookingConfirmation, BookingFormData } from '@/types';

export type BookingSubmitResult =
  | { channel: 'api'; confirmation: BookingConfirmation }
  | { channel: 'formspree-fallback' };

export function useCreateBooking() {
  return useMutation<BookingSubmitResult, Error, BookingFormData>({
    mutationFn: async (data) => {
      const payload = {
        eventType: data.eventType,
        eventDate: data.eventDate?.toISOString(),
        guestCount: data.guestCount,
        location: data.location,
        package: data.package || undefined,
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        message: data.message || undefined,
      };

      try {
        const { data: res } = await api.post<ApiResponse<BookingConfirmation>>(
          '/bookings',
          payload
        );
        return { channel: 'api', confirmation: res.data! };
      } catch (error) {
        // Our API/DB is unreachable or rejected the request for infra reasons —
        // try the direct Formspree channel as a last resort before failing outright.
        const sentToFormspree = await submitBookingToFormspreeDirect(data);
        if (sentToFormspree) {
          return { channel: 'formspree-fallback' };
        }
        throw error;
      }
    },
  });
}
