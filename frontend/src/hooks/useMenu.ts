import { useQuery } from '@tanstack/react-query';
import api from '@/lib/axios';
import { ApiResponse, Category, MenuItem } from '@/types';

interface UseMenuItemsParams {
  category?: string;
  search?: string;
  featured?: boolean;
}

export function useMenuItems(params: UseMenuItemsParams = {}) {
  return useQuery({
    queryKey: ['menu-items', params],
    queryFn: async () => {
      const { data } = await api.get<ApiResponse<MenuItem[]>>('/menu', {
        params: {
          category: params.category,
          search: params.search,
          featured: params.featured ? 'true' : undefined,
        },
      });
      return data.data ?? [];
    },
  });
}

export function useCategories() {
  return useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
      const { data } = await api.get<ApiResponse<Category[]>>('/categories');
      return data.data ?? [];
    },
  });
}
