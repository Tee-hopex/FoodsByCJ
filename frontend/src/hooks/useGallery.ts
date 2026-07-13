import { useQuery } from '@tanstack/react-query';
import api from '@/lib/axios';
import { ApiResponse, GalleryImage } from '@/types';

export function useGalleryImages() {
  return useQuery({
    queryKey: ['gallery'],
    queryFn: async () => {
      const { data } = await api.get<ApiResponse<GalleryImage[]>>('/gallery');
      return data.data ?? [];
    },
  });
}
