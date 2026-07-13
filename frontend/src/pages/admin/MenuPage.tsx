import { useState } from 'react';
import { Plus, Pencil, Trash2, EyeOff } from 'lucide-react';
import {
  useAdminMenuItems,
  useCreateMenuItem,
  useUpdateMenuItem,
  useDeleteMenuItem,
  MenuItemInput,
} from '@/hooks/admin/useAdminMenu';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import Modal from '@/components/admin/Modal';
import MenuItemForm from '@/components/admin/MenuItemForm';
import { MenuItem, Category } from '@/types';

export default function MenuPage() {
  const { data: items, isLoading } = useAdminMenuItems();
  const { mutate: createItem, isPending: isCreating } = useCreateMenuItem();
  const { mutate: updateItem, isPending: isUpdating } = useUpdateMenuItem();
  const { mutate: deleteItem } = useDeleteMenuItem();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | undefined>(undefined);
  const [deleteTarget, setDeleteTarget] = useState<MenuItem | null>(null);

  function openCreate() {
    setEditingItem(undefined);
    setModalOpen(true);
  }

  function openEdit(item: MenuItem) {
    setEditingItem(item);
    setModalOpen(true);
  }

  function handleSubmit(input: MenuItemInput) {
    if (editingItem) {
      updateItem({ id: editingItem._id, input }, { onSuccess: () => setModalOpen(false) });
    } else {
      createItem(input, { onSuccess: () => setModalOpen(false) });
    }
  }

  function confirmDelete() {
    if (deleteTarget) {
      deleteItem(deleteTarget._id);
      setDeleteTarget(null);
    }
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-heading text-2xl text-charcoal font-semibold">Menu</h1>
          <p className="text-charcoal/40 text-sm mt-1">{items?.length ?? 0} items</p>
        </div>
        <button onClick={openCreate} className="btn-primary text-sm py-2.5 px-4">
          <Plus className="h-4 w-4" />
          Add Item
        </button>
      </div>

      {isLoading ? (
        <LoadingSpinner />
      ) : (
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-cream-dark bg-cream/30">
                  {['Item', 'Category', 'Price', 'Status', 'Actions'].map((h) => (
                    <th key={h} className="px-4 py-3 text-xs font-semibold text-charcoal/50 uppercase tracking-wider">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-cream-dark">
                {items?.map((item) => {
                  const category = item.category as Category;
                  return (
                    <tr key={item._id} className="hover:bg-cream/30 transition-colors">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <img src={item.image} alt={item.name} className="w-10 h-10 rounded-lg object-cover shrink-0" />
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-charcoal truncate">{item.name}</p>
                            {item.isFeatured && <p className="text-[10px] text-ember font-semibold uppercase">Featured</p>}
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-charcoal/60">{category?.name ?? '—'}</td>
                      <td className="px-4 py-3 text-sm text-charcoal/70">
                        {item.variants && item.variants.length > 0
                          ? `From ₦${Math.min(...item.variants.map((v) => v.price)).toLocaleString()}`
                          : item.price !== undefined
                          ? `₦${item.price.toLocaleString()}`
                          : '—'}
                      </td>
                      <td className="px-4 py-3">
                        {item.isAvailable ? (
                          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-green-100 text-green-700">Available</span>
                        ) : (
                          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-gray-100 text-gray-500 flex items-center gap-1 w-fit">
                            <EyeOff className="h-3 w-3" /> Hidden
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => openEdit(item)}
                            className="p-1.5 text-charcoal/50 hover:text-ember hover:bg-ember/10 rounded-lg transition-colors"
                          >
                            <Pencil className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => setDeleteTarget(item)}
                            className="p-1.5 text-charcoal/50 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingItem ? 'Edit Menu Item' : 'Add Menu Item'}
        maxWidth="max-w-2xl"
      >
        <MenuItemForm item={editingItem} onSubmit={handleSubmit} isSubmitting={isCreating || isUpdating} />
      </Modal>

      <Modal open={!!deleteTarget} onClose={() => setDeleteTarget(null)} title="Delete Menu Item">
        <p className="text-sm text-charcoal/70 mb-5">
          Are you sure you want to delete <span className="font-semibold">{deleteTarget?.name}</span>? This can't be undone.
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
