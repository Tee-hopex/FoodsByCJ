import { UseFormReturn } from 'react-hook-form';
import { CalendarDays, MapPin, Users, Package, User, Mail, Phone } from 'lucide-react';
import { useMenuItems } from '@/hooks/useMenu';
import { BookingFormData, EventType } from '@/types';

const EVENT_TYPE_LABELS: Record<EventType, string> = {
  wedding: 'Wedding',
  birthday: 'Birthday',
  corporate: 'Corporate Event',
  'private-party': 'Private Party',
  funeral: 'Funeral / Memorial',
  other: 'Other',
};

function Row({ icon: Icon, label, value }: { icon: typeof CalendarDays; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3 py-3 border-b border-cream-dark last:border-0">
      <Icon className="h-4 w-4 text-ember mt-0.5 shrink-0" />
      <div>
        <p className="text-xs text-charcoal/50">{label}</p>
        <p className="text-sm font-medium text-charcoal">{value}</p>
      </div>
    </div>
  );
}

export default function ReviewStep({ form }: { form: UseFormReturn<BookingFormData> }) {
  const values = form.watch();
  const { data: packages } = useMenuItems({ featured: true });
  const selectedPackage = packages?.find((p) => p._id === values.package);

  return (
    <div className="space-y-6">
      <div>
        <p className="font-heading text-lg text-charcoal mb-1">Review your request</p>
        <p className="text-sm text-charcoal/50">
          Take a last look before you send it over — you can go back to change anything.
        </p>
      </div>

      <div className="bg-cream/60 rounded-2xl p-5">
        <Row
          icon={CalendarDays}
          label="Event"
          value={`${EVENT_TYPE_LABELS[values.eventType]} · ${
            values.eventDate
              ? values.eventDate.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
              : '—'
          }`}
        />
        <Row icon={Users} label="Guest Count" value={String(values.guestCount ?? '—')} />
        <Row icon={MapPin} label="Location" value={values.location || '—'} />
        <Row icon={Package} label="Interested In" value={selectedPackage?.name ?? "Not sure yet — we'll advise"} />
        <Row icon={User} label="Name" value={values.fullName || '—'} />
        <Row icon={Mail} label="Email" value={values.email || '—'} />
        <Row icon={Phone} label="Phone" value={values.phone || '—'} />
      </div>

      {values.message && (
        <div>
          <p className="text-xs text-charcoal/50 mb-1">Additional notes</p>
          <p className="text-sm text-charcoal/80 bg-cream/60 rounded-xl p-4">{values.message}</p>
        </div>
      )}
    </div>
  );
}
