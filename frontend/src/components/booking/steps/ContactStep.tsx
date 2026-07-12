import { UseFormReturn } from 'react-hook-form';
import { BookingFormData } from '@/types';

export default function ContactStep({ form }: { form: UseFormReturn<BookingFormData> }) {
  const {
    register,
    formState: { errors },
  } = form;

  return (
    <div className="space-y-5">
      <div>
        <label className="block font-body text-sm font-semibold text-charcoal mb-2">Full Name</label>
        <input
          type="text"
          placeholder="Your name"
          className={`input ${errors.fullName ? 'input-error' : ''}`}
          {...register('fullName', { required: 'Full name is required', minLength: { value: 2, message: 'Name is too short' } })}
        />
        {errors.fullName && <p className="text-red-500 text-xs mt-1.5">{errors.fullName.message}</p>}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block font-body text-sm font-semibold text-charcoal mb-2">Email</label>
          <input
            type="email"
            placeholder="you@email.com"
            className={`input ${errors.email ? 'input-error' : ''}`}
            {...register('email', {
              required: 'Email is required',
              pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email address' },
            })}
          />
          {errors.email && <p className="text-red-500 text-xs mt-1.5">{errors.email.message}</p>}
        </div>

        <div>
          <label className="block font-body text-sm font-semibold text-charcoal mb-2">Phone</label>
          <input
            type="tel"
            placeholder="+234..."
            className={`input ${errors.phone ? 'input-error' : ''}`}
            {...register('phone', {
              required: 'Phone number is required',
              minLength: { value: 10, message: 'Enter a valid phone number' },
              pattern: { value: /^[0-9+\s()-]+$/, message: 'Invalid phone number format' },
            })}
          />
          {errors.phone && <p className="text-red-500 text-xs mt-1.5">{errors.phone.message}</p>}
        </div>
      </div>

      <div>
        <label className="block font-body text-sm font-semibold text-charcoal mb-2">
          Anything else we should know? <span className="text-charcoal/40 font-normal">(optional)</span>
        </label>
        <textarea
          rows={4}
          placeholder="Dietary restrictions, theme, budget range, special requests..."
          className="input resize-none"
          {...register('message')}
        />
      </div>
    </div>
  );
}
