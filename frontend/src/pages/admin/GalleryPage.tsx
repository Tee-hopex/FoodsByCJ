import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import {
  useAdminGallery,
  useCreateGalleryImage,
  useUpdateGalleryImage,
  useDeleteGalleryImage,
} from '@/hooks/admin/useAdminGallery';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import ImageUploader from '@/components/admin/ImageUploader';
import Modal from '@/components/admin/Modal';
import { GalleryImage } from '@/types';

function CaptionField({ image }: { image: GalleryImage }) {
  const [caption, setCaption] = useState(image.caption ?? '');
  const { mutate: update } = useUpdateGalleryImage();

  return (
    <input
      value={caption}
      onChange={(e) => setCaption(e.target.value)}
      onBlur={() => {
        if (caption !== (image.caption ?? '')) {
          update({ id: image._id, input: { caption } });
        }
      }}
      placeholder="Add a caption..."
      className="w-full text-xs bg-transparent border-0 border-t border-cream-dark px-3 py-2 focus:outline-none focus:bg-cream/50"
    />
  );
}

export default function GalleryPage() {
  const { data: images, isLoading } = useAdminGallery();
  const { mutate: createImage } = useCreateGalleryImage();
  const { mutate: deleteImage } = useDeleteGalleryImage();
  const [uploadBuffer, setUploadBuffer] = useState<string[]>([]);
  const [deleteTarget, setDeleteTarget] = useState<GalleryImage | null>(null);

  function handleUpload(urls: string[]) {
    const newOnes = urls.slice(uploadBuffer.length);
    newOnes.forEach((url, i) => {
      createImage({ image: url, order: (images?.length ?? 0) + i });
    });
    setUploadBuffer([]);
  }

  function confirmDelete() {
    if (deleteTarget) {
      deleteImage(deleteTarget._id);
      setDeleteTarget(null);
    }
  }

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="mb-6">
        <h1 className="font-heading text-2xl text-charcoal font-semibold">Gallery</h1>
        <p className="text-charcoal/40 text-sm mt-1">{images?.length ?? 0} photos</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
        <ImageUploader images={uploadBuffer} onChange={handleUpload} folder="gallery" maxImages={10} label="Add Photos" />
      </div>

      {isLoading ? (
        <LoadingSpinner />
      ) : !images?.length ? (
        <p className="text-center py-16 text-charcoal/30 text-sm">No photos yet — add some above.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {images.map((img) => (
            <div key={img._id} className="bg-white rounded-2xl shadow-sm overflow-hidden group relative">
              <div className="relative">
                <img src={img.image} alt={img.caption ?? ''} className="w-full h-36 object-cover" />
                <button
                  onClick={() => setDeleteTarget(img)}
                  className="absolute top-2 right-2 p-1.5 bg-black/50 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
              <CaptionField image={img} />
            </div>
          ))}
        </div>
      )}

      <Modal open={!!deleteTarget} onClose={() => setDeleteTarget(null)} title="Delete Photo">
        <p className="text-sm text-charcoal/70 mb-5">Are you sure you want to remove this photo from the gallery?</p>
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
