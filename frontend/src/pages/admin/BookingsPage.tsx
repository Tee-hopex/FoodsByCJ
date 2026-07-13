import { useState } from 'react';
import { MessageCircle, ChevronDown, Save } from 'lucide-react';
import { useAdminBookings, useUpdateBookingStatus, useUpdateBookingNotes } from '@/hooks/admin/useAdminBookings';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import BookingStatusBadge from '@/components/admin/BookingStatusBadge';
import { Booking, BookingStatus, MenuItem } from '@/types';

type StatusFilter = 'all' | BookingStatus;

const STATUS_TABS: { value: StatusFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'new', label: 'New' },
  { value: 'contacted', label: 'Contacted' },
  { value: 'confirmed', label: 'Confirmed' },
  { value: 'completed', label: 'Completed' },
  { value: 'cancelled', label: 'Cancelled' },
];

const NEXT_STATUSES: Record<BookingStatus, BookingStatus[]> = {
  new: ['contacted', 'cancelled'],
  contacted: ['confirmed', 'cancelled'],
  confirmed: ['completed', 'cancelled'],
  completed: [],
  cancelled: [],
};

const EVENT_TYPE_LABELS: Record<string, string> = {
  wedding: 'Wedding',
  birthday: 'Birthday',
  corporate: 'Corporate Event',
  'private-party': 'Private Party',
  funeral: 'Funeral / Memorial',
  other: 'Other',
};

function BookingRow({ booking }: { booking: Booking }) {
  const [expanded, setExpanded] = useState(false);
  const [notes, setNotes] = useState(booking.adminNotes ?? '');
  const { mutate: updateStatus, isPending } = useUpdateBookingStatus();
  const { mutate: saveNotes, isPending: isSavingNotes } = useUpdateBookingNotes();
  const notesDirty = notes !== (booking.adminNotes ?? '');

  const nextStatuses = NEXT_STATUSES[booking.status] ?? [];
  const phone = booking.phone.replace(/\D/g, '');
  const waMessage = encodeURIComponent(
    `Hi ${booking.fullName}, this is FoodsbyCJ regarding your booking ${booking.bookingRef}. `
  );
  const whatsappUrl = `https://wa.me/${phone}?text=${waMessage}`;
  const packageName = typeof booking.package === 'object' ? (booking.package as MenuItem)?.name : undefined;

  return (
    <>
      <tr className="hover:bg-cream/30 transition-colors">
        <td className="px-4 py-3">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="text-sm font-semibold text-charcoal hover:text-ember transition-colors text-left"
          >
            {booking.bookingRef}
          </button>
          <p className="text-xs text-charcoal/40">{new Date(booking.createdAt).toLocaleDateString('en-GB')}</p>
        </td>

        <td className="px-4 py-3">
          <p className="text-sm font-medium text-charcoal">{booking.fullName}</p>
          <p className="text-xs text-charcoal/40">{booking.phone}</p>
        </td>

        <td className="px-4 py-3 text-sm text-charcoal/70 hidden sm:table-cell">
          {EVENT_TYPE_LABELS[booking.eventType] ?? booking.eventType}
        </td>

        <td className="px-4 py-3 text-sm text-charcoal/70 hidden md:table-cell">
          {new Date(booking.eventDate).toLocaleDateString('en-GB')}
        </td>

        <td className="px-4 py-3 text-sm text-charcoal/70 hidden md:table-cell text-center">
          {booking.guestCount}
        </td>

        <td className="px-4 py-3">
          <BookingStatusBadge status={booking.status} />
        </td>

        <td className="px-4 py-3">
          <div className="flex items-center gap-1.5 flex-wrap">
            {nextStatuses.length > 0 && (
              <div className="relative">
                <select
                  disabled={isPending}
                  value=""
                  onChange={(e) => {
                    if (e.target.value) updateStatus({ id: booking._id, status: e.target.value });
                  }}
                  className="appearance-none text-xs border border-cream-dark rounded-lg pl-2.5 pr-6 py-1.5 bg-white text-charcoal focus:outline-none focus:ring-1 focus:ring-ember disabled:opacity-50 cursor-pointer"
                >
                  <option value="">Move to…</option>
                  {nextStatuses.map((s) => (
                    <option key={s} value={s}>
                      {s.charAt(0).toUpperCase() + s.slice(1)}
                    </option>
                  ))}
                </select>
                <ChevronDown className="h-3 w-3 text-charcoal/40 absolute right-1.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            )}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="p-1.5 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
              title="Message on WhatsApp"
            >
              <MessageCircle className="h-4 w-4" />
            </a>
          </div>
        </td>
      </tr>

      {expanded && (
        <tr>
          <td colSpan={7} className="px-4 pb-4 bg-cream/20">
            <div className="rounded-xl border border-cream-dark p-4 mt-1 space-y-2 text-xs text-charcoal/60">
              <p>Email: <span className="text-charcoal">{booking.email}</span></p>
              <p>Location: <span className="text-charcoal">{booking.location}</span></p>
              {packageName && <p>Interested in: <span className="text-charcoal">{packageName}</span></p>}
              {booking.message && <p>Note: <span className="text-charcoal">{booking.message}</span></p>}
              <p>Confirmation email: <span className="text-charcoal">{booking.emailConfirmationSent ? 'Sent' : 'Not sent'}</span></p>

              <div className="pt-2">
                <label className="block text-charcoal/70 font-medium mb-1">Internal notes (not visible to customer)</label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Called, awaiting deposit confirmation..."
                  className="w-full text-xs rounded-lg border border-cream-dark px-3 py-2 bg-white text-charcoal focus:outline-none focus:ring-1 focus:ring-ember resize-none"
                />
                <button
                  type="button"
                  disabled={!notesDirty || isSavingNotes}
                  onClick={() => saveNotes({ id: booking._id, adminNotes: notes })}
                  className="mt-1.5 flex items-center gap-1.5 text-xs text-ember hover:text-ember-dark disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <Save className="h-3 w-3" />
                  {isSavingNotes ? 'Saving...' : 'Save Notes'}
                </button>
              </div>
            </div>
          </td>
        </tr>
      )}
    </>
  );
}

export default function BookingsPage() {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const { data, isLoading } = useAdminBookings({
    status: statusFilter === 'all' ? undefined : statusFilter,
    limit: 50,
  });

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="font-heading text-2xl text-charcoal font-semibold">Bookings</h1>
        <p className="text-charcoal/40 text-sm mt-1">{data?.pagination.total ?? 0} total bookings</p>
      </div>

      <div className="flex gap-1.5 flex-wrap mb-4">
        {STATUS_TABS.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            onClick={() => setStatusFilter(value)}
            className={`px-3.5 py-1.5 rounded-xl text-sm font-medium transition-colors ${
              statusFilter === value
                ? 'bg-charcoal text-cream'
                : 'bg-white text-charcoal/60 hover:text-charcoal border border-cream-dark'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        {isLoading ? (
          <LoadingSpinner />
        ) : !data?.data.length ? (
          <p className="text-center py-16 text-charcoal/30 text-sm">No bookings found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-cream-dark bg-cream/30">
                  {['Ref', 'Customer', 'Event', 'Date', 'Guests', 'Status', 'Actions'].map((h) => (
                    <th
                      key={h}
                      className={`px-4 py-3 text-xs font-semibold text-charcoal/50 uppercase tracking-wider ${
                        h === 'Event' ? 'hidden sm:table-cell' : ''
                      } ${h === 'Date' ? 'hidden md:table-cell' : ''} ${h === 'Guests' ? 'hidden md:table-cell text-center' : ''}`}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-cream-dark">
                {data.data.map((booking) => (
                  <BookingRow key={booking._id} booking={booking} />
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
