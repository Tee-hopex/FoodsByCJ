import { Controller, UseFormReturn } from 'react-hook-form';
import { Heart, PartyPopper, Briefcase, Flower2, Users, Sparkles } from 'lucide-react';
import DateField from '../DateField';
import { BookingFormData, EventType } from '@/types';

const EVENT_TYPES: { value: EventType; label: string; icon: typeof Heart }[] = [
  { value: 'wedding', label: 'Wedding', icon: Heart },
  { value: 'birthday', label: 'Birthday', icon: PartyPopper },
  { value: 'corporate', label: 'Corporate', icon: Briefcase },
  { value: 'private-party', label: 'Private Party', icon: Users },
  { value: 'funeral', label: 'Funeral', icon: Flower2 },
  { value: 'other', label: 'Other', icon: Sparkles },
];

export default function EventDetailsStep({ form }: { form: UseFormReturn<BookingFormData> }) {
  const {
    register,
    control,
    watch,
    formState: { errors },
  } = form;
  const selectedType = watch('eventType');

  return (
    <div className="space-y-7">
      <div>
        <label className="block font-body text-sm font-semibold text-charcoal mb-3">
          What are you celebrating?
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {EVENT_TYPES.map(({ value, label, icon: Icon }) => (
            <label
              key={value}
              className={`flex flex-col items-center gap-2 py-4 px-3 rounded-2xl border-2 cursor-pointer transition-all ${
                selectedType === value
                  ? 'border-ember bg-ember/5'
                  : 'border-cream-dark bg-white hover:border-ember/40'
              }`}
            >
              <input type="radio" value={value} className="sr-only" {...register('eventType', { required: true })} />
              <Icon className={`h-5 w-5 ${selectedType === value ? 'text-ember' : 'text-charcoal/50'}`} />
              <span className={`text-xs font-medium ${selectedType === value ? 'text-ember' : 'text-charcoal/70'}`}>
                {label}
              </span>
            </label>
          ))}
        </div>
        {errors.eventType && <p className="text-red-500 text-xs mt-2">Please select an event type.</p>}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block font-body text-sm font-semibold text-charcoal mb-2">Event Date</label>
          <Controller
            name="eventDate"
            control={control}
            rules={{ required: 'Select an event date' }}
            render={({ field }) => (
              <DateField value={field.value} onChange={field.onChange} error={errors.eventDate?.message} />
            )}
          />
          {errors.eventDate && <p className="text-red-500 text-xs mt-1.5">{errors.eventDate.message}</p>}
        </div>

        <div>
          <label className="block font-body text-sm font-semibold text-charcoal mb-2">Guest Count</label>
          <input
            type="number"
            min={1}
            placeholder="e.g. 80"
            className={`input ${errors.guestCount ? 'input-error' : ''}`}
            {...register('guestCount', {
              required: 'Enter your expected guest count',
              min: { value: 1, message: 'Must be at least 1 guest' },
              valueAsNumber: true,
            })}
          />
          {errors.guestCount && <p className="text-red-500 text-xs mt-1.5">{errors.guestCount.message}</p>}
        </div>
      </div>

      <div>
        <label className="block font-body text-sm font-semibold text-charcoal mb-2">Event Location</label>
        <input
          type="text"
          placeholder="Venue name, city, or address"
          className={`input ${errors.location ? 'input-error' : ''}`}
          {...register('location', { required: 'Enter the event location', minLength: { value: 3, message: 'Location is too short' } })}
        />
        {errors.location && <p className="text-red-500 text-xs mt-1.5">{errors.location.message}</p>}
      </div>
    </div>
  );
}
