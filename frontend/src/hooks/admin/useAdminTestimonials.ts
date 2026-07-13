import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import adminApi from '@/lib/adminAxios';
import { ApiResponse, Testimonial } from '@/types';
import toast from 'react-hot-toast';

export interface TestimonialInput {
  authorName: string;
  eventType?: string;
  rating: number;
  quote: string;
  image?: string;
  isFeatured: boolean;
}

export function useAdminTestimonials() {
  return useQuery({
    queryKey: ['admin', 'testimonials'],
    queryFn: async () => {
      const { data } = await adminApi.get<ApiResponse<Testimonial[]>>('/testimonials');
      return data.data ?? [];
    },
  });
}

export function useCreateTestimonial() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: TestimonialInput) => {
      const { data } = await adminApi.post<ApiResponse<Testimonial>>('/testimonials', input);
      return data.data!;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['admin', 'testimonials'] });
      qc.invalidateQueries({ queryKey: ['testimonials'] });
      toast.success('Testimonial created!');
    },
    onError: (e: Error) => toast.error(e.message),
  });
}

export function useUpdateTestimonial() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, input }: { id: string; input: Partial<TestimonialInput> }) => {
      const { data } = await adminApi.put<ApiResponse<Testimonial>>(`/testimonials/${id}`, input);
      return data.data!;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['admin', 'testimonials'] });
      qc.invalidateQueries({ queryKey: ['testimonials'] });
      toast.success('Testimonial updated!');
    },
    onError: (e: Error) => toast.error(e.message),
  });
}

export function useDeleteTestimonial() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      await adminApi.delete(`/testimonials/${id}`);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['admin', 'testimonials'] });
      qc.invalidateQueries({ queryKey: ['testimonials'] });
      toast.success('Testimonial deleted.');
    },
    onError: (e: Error) => toast.error(e.message),
  });
}
