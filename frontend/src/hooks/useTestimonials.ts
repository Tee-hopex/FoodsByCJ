import { useQuery } from '@tanstack/react-query';
import api from '@/lib/axios';
import { ApiResponse, Testimonial } from '@/types';

export function useTestimonials(featuredOnly = false) {
  return useQuery({
    queryKey: ['testimonials', { featuredOnly }],
    queryFn: async () => {
      const { data } = await api.get<ApiResponse<Testimonial[]>>('/testimonials', {
        params: { featured: featuredOnly ? 'true' : undefined },
      });
      return data.data ?? [];
    },
  });
}
