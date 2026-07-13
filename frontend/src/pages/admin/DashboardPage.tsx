import { Link } from 'react-router-dom';
import {
  CalendarCheck, MailQuestion, PhoneCall, CheckCircle2,
  PartyPopper, XCircle, UtensilsCrossed, ArrowRight,
} from 'lucide-react';
import { useAdminDashboard } from '@/hooks/admin/useAdminDashboard';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import BookingStatusBadge from '@/components/admin/BookingStatusBadge';

function StatCard({
  label, value, icon: Icon, accent = 'ember',
}: {
  label: string;
  value: string | number;
  icon: React.ElementType;
  accent?: 'ember' | 'gold' | 'olive' | 'charcoal';
}) {
  const accentMap = {
    ember: 'bg-ember/10 text-ember',
    gold: 'bg-gold/20 text-gold-dark',
    olive: 'bg-olive/10 text-olive-dark',
    charcoal: 'bg-charcoal/10 text-charcoal',
  };
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm">
      <div className={`inline-flex p-2.5 rounded-xl mb-4 ${accentMap[accent]}`}>
        <Icon className="h-5 w-5" />
      </div>
      <p className="font-heading text-2xl font-bold text-charcoal">{value}</p>
      <p className="text-sm text-charcoal/50 mt-0.5">{label}</p>
    </div>
  );
}

export default function DashboardPage() {
  const { data: stats, isLoading } = useAdminDashboard();

  if (isLoading) return <LoadingSpinner />;
  if (!stats) return null;

  const { bookings, menu, totalTestimonials, recentBookings } = stats;

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="font-heading text-2xl text-charcoal font-semibold">Dashboard</h1>
        <p className="text-charcoal/40 text-sm mt-1">Welcome back. Here's what's happening today.</p>
      </div>

      {/* Top stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Total Bookings" value={bookings.total} icon={CalendarCheck} accent="ember" />
        <StatCard label="Menu Items" value={menu.total} icon={UtensilsCrossed} accent="gold" />
        <StatCard label="Testimonials" value={totalTestimonials} icon={PartyPopper} accent="olive" />
        <StatCard label="Unavailable Items" value={menu.unavailable} icon={XCircle} accent="charcoal" />
      </div>

      {/* Booking status breakdown */}
      <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 mb-6">
        {[
          { label: 'New', value: bookings.new, icon: MailQuestion, color: 'text-yellow-600' },
          { label: 'Contacted', value: bookings.contacted, icon: PhoneCall, color: 'text-blue-600' },
          { label: 'Confirmed', value: bookings.confirmed, icon: CheckCircle2, color: 'text-purple-600' },
          { label: 'Completed', value: bookings.completed, icon: PartyPopper, color: 'text-green-600' },
          { label: 'Cancelled', value: bookings.cancelled, icon: XCircle, color: 'text-red-500' },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-white rounded-2xl p-4 text-center shadow-sm">
            <Icon className={`h-5 w-5 mx-auto mb-2 ${color}`} />
            <p className="font-bold text-charcoal text-lg">{value}</p>
            <p className="text-[10px] text-charcoal/40 uppercase tracking-wider">{label}</p>
          </div>
        ))}
      </div>

      {/* Recent bookings */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-cream-dark">
          <h2 className="font-heading text-base font-semibold text-charcoal">Recent Bookings</h2>
          <Link to="/admin/bookings" className="text-xs text-ember flex items-center gap-1 hover:underline">
            View all <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
        <div className="divide-y divide-cream-dark">
          {recentBookings.length === 0 && (
            <p className="text-center py-10 text-charcoal/30 text-sm">No bookings yet.</p>
          )}
          {recentBookings.map((booking) => (
            <div key={booking._id} className="flex items-center gap-3 px-5 py-3">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-charcoal truncate">{booking.fullName}</p>
                <p className="text-xs text-charcoal/40 truncate">
                  {booking.bookingRef} · {new Date(booking.eventDate).toLocaleDateString()}
                </p>
              </div>
              <BookingStatusBadge status={booking.status} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
