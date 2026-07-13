import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Plus, Pencil, Trash2, Star } from 'lucide-react';
import {
  useAdminTestimonials,
  useCreateTestimonial,
  useUpdateTestimonial,
  useDeleteTestimonial,
  TestimonialInput,
} from '@/hooks/admin/useAdminTestimonials';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import Modal from '@/components/admin/Modal';
import ImageUploader from '@/components/admin/ImageUploader';
import { Testimonial } from '@/types';

function TestimonialForm({
  testimonial,
  onSubmit,
  isSubmitting,
}: {
  testimonial?: Testimonial;
  onSubmit: (input: TestimonialInput) => void;
  isSubmitting: boolean;
}) {
  const { register, handleSubmit, reset, watch, setValue } = useForm<TestimonialInput>({
    defaultValues: {
      authorName: testimonial?.authorName ?? '',
      eventType: testimonial?.eventType ?? '',
      rating: testimonial?.rating ?? 5,
      quote: testimonial?.quote ?? '',
      image: testimonial?.image ?? '',
      isFeatured: testimonial?.isFeatured ?? false,
    },
  });
  const image = watch('image');

  useEffect(() => {
    reset({
      authorName: testimonial?.authorName ?? '',
      eventType: testimonial?.eventType ?? '',
      rating: testimonial?.rating ?? 5,
      quote: testimonial?.quote ?? '',
      image: testimonial?.image ?? '',
      isFeatured: testimonial?.isFeatured ?? false,
    });
  }, [testimonial, reset]);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-charcoal mb-1.5">Customer Name</label>
        <input className="input" {...register('authorName', { required: true })} />
      </div>
      <ImageUploader
        images={image ? [image] : []}
        onChange={(urls) => setValue('image', urls[0] ?? '')}
        folder="testimonials"
        maxImages={1}
        label="Customer Photo (optional)"
      />
      <div>
        <label className="block text-sm font-medium text-charcoal mb-1.5">Context (optional)</label>
        <input className="input" placeholder="e.g. Wedding, Craving Box order" {...register('eventType')} />
      </div>
      <div>
        <label className="block text-sm font-medium text-charcoal mb-1.5">Quote</label>
        <textarea rows={3} className="input resize-none" {...register('quote', { required: true })} />
      </div>
      <div>
        <label className="block text-sm font-medium text-charcoal mb-1.5">Rating</label>
        <select className="input" {...register('rating', { valueAsNumber: true })}>
          {[5, 4, 3, 2, 1].map((n) => (
            <option key={n} value={n}>{n} star{n > 1 ? 's' : ''}</option>
          ))}
        </select>
      </div>
      <label className="flex items-center gap-2 text-sm text-charcoal/70">
        <input type="checkbox" {...register('isFeatured')} className="rounded" />
        Featured on homepage
      </label>
      <button type="submit" disabled={isSubmitting} className="btn-primary w-full justify-center disabled:opacity-60">
        {isSubmitting ? 'Saving...' : testimonial ? 'Save Changes' : 'Create Testimonial'}
      </button>
    </form>
  );
}

export default function TestimonialsPage() {
  const { data: testimonials, isLoading } = useAdminTestimonials();
  const { mutate: createTestimonial, isPending: isCreating } = useCreateTestimonial();
  const { mutate: updateTestimonial, isPending: isUpdating } = useUpdateTestimonial();
  const { mutate: deleteTestimonial } = useDeleteTestimonial();

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Testimonial | undefined>(undefined);
  const [deleteTarget, setDeleteTarget] = useState<Testimonial | null>(null);

  function handleSubmit(input: TestimonialInput) {
    if (editing) {
      updateTestimonial({ id: editing._id, input }, { onSuccess: () => setModalOpen(false) });
    } else {
      createTestimonial(input, { onSuccess: () => setModalOpen(false) });
    }
  }

  function confirmDelete() {
    if (deleteTarget) {
      deleteTestimonial(deleteTarget._id);
      setDeleteTarget(null);
    }
  }

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-heading text-2xl text-charcoal font-semibold">Testimonials</h1>
          <p className="text-charcoal/40 text-sm mt-1">{testimonials?.length ?? 0} testimonials</p>
        </div>
        <button
          onClick={() => { setEditing(undefined); setModalOpen(true); }}
          className="btn-primary text-sm py-2.5 px-4"
        >
          <Plus className="h-4 w-4" />
          Add Testimonial
        </button>
      </div>

      {isLoading ? (
        <LoadingSpinner />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {testimonials?.map((t) => (
            <div key={t._id} className="bg-white rounded-2xl p-5 shadow-sm">
              <div className="flex items-start justify-between mb-3">
                <div className="flex gap-0.5">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-gold text-gold" />
                  ))}
                </div>
                {t.isFeatured && (
                  <span className="text-[10px] font-semibold text-ember uppercase">Featured</span>
                )}
              </div>
              <p className="text-sm text-charcoal/70 leading-relaxed mb-3">"{t.quote}"</p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-charcoal">{t.authorName}</p>
                  {t.eventType && <p className="text-xs text-charcoal/40">{t.eventType}</p>}
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => { setEditing(t); setModalOpen(true); }}
                    className="p-1.5 text-charcoal/50 hover:text-ember hover:bg-ember/10 rounded-lg transition-colors"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setDeleteTarget(t)}
                    className="p-1.5 text-charcoal/50 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Testimonial' : 'Add Testimonial'}>
        <TestimonialForm testimonial={editing} onSubmit={handleSubmit} isSubmitting={isCreating || isUpdating} />
      </Modal>

      <Modal open={!!deleteTarget} onClose={() => setDeleteTarget(null)} title="Delete Testimonial">
        <p className="text-sm text-charcoal/70 mb-5">
          Are you sure you want to delete this testimonial from <span className="font-semibold">{deleteTarget?.authorName}</span>?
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
