import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import adminApi from '@/lib/adminAxios';
import { ApiResponse, GalleryImage } from '@/types';
import toast from 'react-hot-toast';

export interface GalleryImageInput {
  image: string;
  publicId?: string;
  caption?: string;
  category?: string;
  order: number;
}

export function useAdminGallery() {
  return useQuery({
    queryKey: ['admin', 'gallery'],
    queryFn: async () => {
      const { data } = await adminApi.get<ApiResponse<GalleryImage[]>>('/gallery');
      return data.data ?? [];
    },
  });
}

function invalidateGallery(qc: ReturnType<typeof useQueryClient>) {
  qc.invalidateQueries({ queryKey: ['admin', 'gallery'] });
  qc.invalidateQueries({ queryKey: ['gallery'] });
}

export function useCreateGalleryImage() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: GalleryImageInput) => {
      const { data } = await adminApi.post<ApiResponse<GalleryImage>>('/gallery', input);
      return data.data!;
    },
    onSuccess: () => {
      invalidateGallery(qc);
      toast.success('Photo added to gallery!');
    },
    onError: (e: Error) => toast.error(e.message),
  });
}

export function useUpdateGalleryImage() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, input }: { id: string; input: Partial<GalleryImageInput> }) => {
      const { data } = await adminApi.put<ApiResponse<GalleryImage>>(`/gallery/${id}`, input);
      return data.data!;
    },
    onSuccess: () => {
      invalidateGallery(qc);
      toast.success('Photo updated!');
    },
    onError: (e: Error) => toast.error(e.message),
  });
}

export function useDeleteGalleryImage() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      await adminApi.delete(`/gallery/${id}`);
    },
    onSuccess: () => {
      invalidateGallery(qc);
      toast.success('Photo removed.');
    },
    onError: (e: Error) => toast.error(e.message),
  });
}
