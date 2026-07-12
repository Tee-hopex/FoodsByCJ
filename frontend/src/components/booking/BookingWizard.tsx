import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import StepIndicator from './StepIndicator';
import EventDetailsStep from './steps/EventDetailsStep';
import PackageStep from './steps/PackageStep';
import ContactStep from './steps/ContactStep';
import ReviewStep from './steps/ReviewStep';
import SuccessScreen from './SuccessScreen';
import { useCreateBooking } from '@/hooks/useBooking';
import { BookingFormData } from '@/types';

const STEPS = ['Event Details', 'Package', 'Your Details', 'Review'];

const STEP_FIELDS: (keyof BookingFormData)[][] = [
  ['eventType', 'eventDate', 'guestCount', 'location'],
  [],
  ['fullName', 'email', 'phone'],
  [],
];

export default function BookingWizard() {
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const { mutateAsync, isPending, data: result, isSuccess } = useCreateBooking();

  const form = useForm<BookingFormData>({
    defaultValues: {
      eventType: undefined,
      eventDate: undefined,
      guestCount: undefined,
      location: '',
      package: undefined,
      fullName: '',
      email: '',
      phone: '',
      message: '',
    },
    mode: 'onBlur',
  });

  const isLastStep = step === STEPS.length - 1;

  async function goNext() {
    const valid = await form.trigger(STEP_FIELDS[step]);
    if (!valid) return;
    setDirection(1);
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  }

  function goBack() {
    setDirection(-1);
    setStep((s) => Math.max(s - 1, 0));
  }

  async function onSubmit(data: BookingFormData) {
    try {
      await mutateAsync(data);
    } catch {
      toast.error("We couldn't send your request. Please check your connection and try again.");
    }
  }

  if (isSuccess && result) {
    return <SuccessScreen result={result} />;
  }

  return (
    <div>
      <StepIndicator steps={STEPS} currentStep={step} />

      <form onSubmit={form.handleSubmit(onSubmit)}>
        <div className="relative overflow-hidden min-h-[360px]">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={step}
              custom={direction}
              initial={{ opacity: 0, x: direction * 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -40 }}
              transition={{ duration: 0.25 }}
            >
              {step === 0 && <EventDetailsStep form={form} />}
              {step === 1 && <PackageStep form={form} />}
              {step === 2 && <ContactStep form={form} />}
              {step === 3 && <ReviewStep form={form} />}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-between mt-10 pt-6 border-t border-cream-dark">
          <button
            type="button"
            onClick={goBack}
            disabled={step === 0}
            className="btn-outline text-sm py-2.5 px-5 disabled:opacity-0 disabled:pointer-events-none"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </button>

          {isLastStep ? (
            <button type="submit" disabled={isPending} className="btn-primary text-sm py-2.5 px-6">
              {isPending ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Sending...
                </>
              ) : (
                'Send Booking Request'
              )}
            </button>
          ) : (
            <button type="button" onClick={goNext} className="btn-primary text-sm py-2.5 px-6">
              Continue
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
