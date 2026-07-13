import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { useCategories } from '@/hooks/useMenu';
import { useCreateCategory, useUpdateCategory, useDeleteCategory, CategoryInput } from '@/hooks/admin/useAdminCategories';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import Modal from '@/components/admin/Modal';
import { Category } from '@/types';

function CategoryForm({
  category,
  onSubmit,
  isSubmitting,
}: {
  category?: Category;
  onSubmit: (input: CategoryInput) => void;
  isSubmitting: boolean;
}) {
  const { register, handleSubmit, reset } = useForm<CategoryInput>({
    defaultValues: { name: category?.name ?? '', description: category?.description ?? '', order: category?.order ?? 0 },
  });

  useEffect(() => {
    reset({ name: category?.name ?? '', description: category?.description ?? '', order: category?.order ?? 0 });
  }, [category, reset]);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-charcoal mb-1.5">Name</label>
        <input className="input" {...register('name', { required: true })} />
      </div>
      <div>
        <label className="block text-sm font-medium text-charcoal mb-1.5">Description</label>
        <textarea rows={2} className="input resize-none" {...register('description')} />
      </div>
      <div>
        <label className="block text-sm font-medium text-charcoal mb-1.5">Display Order</label>
        <input type="number" className="input" {...register('order', { valueAsNumber: true })} />
      </div>
      <button type="submit" disabled={isSubmitting} className="btn-primary w-full justify-center disabled:opacity-60">
        {isSubmitting ? 'Saving...' : category ? 'Save Changes' : 'Create Category'}
      </button>
    </form>
  );
}

export default function CategoriesPage() {
  const { data: categories, isLoading } = useCategories();
  const { mutate: createCategory, isPending: isCreating } = useCreateCategory();
  const { mutate: updateCategory, isPending: isUpdating } = useUpdateCategory();
  const { mutate: deleteCategory } = useDeleteCategory();

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Category | undefined>(undefined);
  const [deleteTarget, setDeleteTarget] = useState<Category | null>(null);

  function handleSubmit(input: CategoryInput) {
    if (editing) {
      updateCategory({ id: editing._id, input }, { onSuccess: () => setModalOpen(false) });
    } else {
      createCategory(input, { onSuccess: () => setModalOpen(false) });
    }
  }

  function confirmDelete() {
    if (deleteTarget) {
      deleteCategory(deleteTarget._id);
      setDeleteTarget(null);
    }
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-heading text-2xl text-charcoal font-semibold">Categories</h1>
          <p className="text-charcoal/40 text-sm mt-1">{categories?.length ?? 0} categories</p>
        </div>
        <button
          onClick={() => { setEditing(undefined); setModalOpen(true); }}
          className="btn-primary text-sm py-2.5 px-4"
        >
          <Plus className="h-4 w-4" />
          Add Category
        </button>
      </div>

      {isLoading ? (
        <LoadingSpinner />
      ) : (
        <div className="bg-white rounded-2xl shadow-sm divide-y divide-cream-dark">
          {categories?.map((cat) => (
            <div key={cat._id} className="flex items-center gap-4 px-5 py-4">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-charcoal">{cat.name}</p>
                {cat.description && <p className="text-xs text-charcoal/50 mt-0.5">{cat.description}</p>}
              </div>
              <span className="text-xs text-charcoal/30">Order {cat.order}</span>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => { setEditing(cat); setModalOpen(true); }}
                  className="p-1.5 text-charcoal/50 hover:text-ember hover:bg-ember/10 rounded-lg transition-colors"
                >
                  <Pencil className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setDeleteTarget(cat)}
                  className="p-1.5 text-charcoal/50 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Category' : 'Add Category'}>
        <CategoryForm category={editing} onSubmit={handleSubmit} isSubmitting={isCreating || isUpdating} />
      </Modal>

      <Modal open={!!deleteTarget} onClose={() => setDeleteTarget(null)} title="Delete Category">
        <p className="text-sm text-charcoal/70 mb-5">
          Are you sure you want to delete <span className="font-semibold">{deleteTarget?.name}</span>? Categories with
          menu items still assigned to them can't be deleted.
        </p>
        <div className="flex gap-3">
          <button onClick={() => setDeleteTarget(null)} className="btn-outline flex-1 justify-center">
            Cancel
          </button>
          <button onClick={confirmDelete} className="btn flex-1 justify-center bg-red-500 text-white hover:bg-red-600">
            Delete
          </button>
        </div>
      </Modal>
    </div>
  );
}
