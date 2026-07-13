import { useMutation, useQueryClient } from '@tanstack/react-query';
import adminApi from '@/lib/adminAxios';
import { ApiResponse, Category } from '@/types';
import toast from 'react-hot-toast';

export interface CategoryInput {
  name: string;
  description?: string;
  order: number;
}

function invalidateCategoryQueries(qc: ReturnType<typeof useQueryClient>) {
  qc.invalidateQueries({ queryKey: ['categories'] });
}

export function useCreateCategory() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: CategoryInput) => {
      const { data } = await adminApi.post<ApiResponse<Category>>('/categories', input);
      return data.data!;
    },
    onSuccess: () => {
      invalidateCategoryQueries(qc);
      toast.success('Category created!');
    },
    onError: (e: Error) => toast.error(e.message),
  });
}

export function useUpdateCategory() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, input }: { id: string; input: Partial<CategoryInput> }) => {
      const { data } = await adminApi.put<ApiResponse<Category>>(`/categories/${id}`, input);
      return data.data!;
    },
    onSuccess: () => {
      invalidateCategoryQueries(qc);
      toast.success('Category updated!');
    },
    onError: (e: Error) => toast.error(e.message),
  });
}

export function useDeleteCategory() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      await adminApi.delete(`/categories/${id}`);
    },
    onSuccess: () => {
      invalidateCategoryQueries(qc);
      toast.success('Category deleted.');
    },
    onError: (e: Error) => toast.error(e.message),
  });
}
