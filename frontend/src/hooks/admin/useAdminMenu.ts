import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import adminApi from '@/lib/adminAxios';
import { ApiResponse, MenuItem } from '@/types';
import toast from 'react-hot-toast';

export interface MenuItemInput {
  name: string;
  description: string;
  price?: number;
  priceNote?: string;
  variants?: { label: string; price: number }[];
  includes?: string[];
  addOns?: { name: string; price: number }[];
  image: string;
  category: string;
  dietaryTags: string[];
  isFeatured: boolean;
  isAvailable: boolean;
}

export function useAdminMenuItems() {
  return useQuery({
    queryKey: ['admin', 'menu'],
    queryFn: async () => {
      const { data } = await adminApi.get<ApiResponse<MenuItem[]>>('/admin/menu');
      return data.data ?? [];
    },
  });
}

export function useCreateMenuItem() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: MenuItemInput) => {
      const { data } = await adminApi.post<ApiResponse<MenuItem>>('/menu', input);
      return data.data!;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['admin', 'menu'] });
      qc.invalidateQueries({ queryKey: ['admin', 'dashboard'] });
      toast.success('Menu item created!');
    },
    onError: (e: Error) => toast.error(e.message),
  });
}

export function useUpdateMenuItem() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, input }: { id: string; input: MenuItemInput }) => {
      const { data } = await adminApi.put<ApiResponse<MenuItem>>(`/menu/${id}`, input);
      return data.data!;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['admin', 'menu'] });
      toast.success('Menu item updated!');
    },
    onError: (e: Error) => toast.error(e.message),
  });
}

export function useDeleteMenuItem() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      await adminApi.delete(`/menu/${id}`);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['admin', 'menu'] });
      qc.invalidateQueries({ queryKey: ['admin', 'dashboard'] });
      toast.success('Menu item deleted.');
    },
    onError: (e: Error) => toast.error(e.message),
  });
}
