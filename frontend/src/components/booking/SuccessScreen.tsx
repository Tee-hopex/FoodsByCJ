import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { BookingSubmitResult } from '@/hooks/useBooking';

export default function SuccessScreen({ result }: { result: BookingSubmitResult }) {
  const bookingRef = result.channel === 'api' ? result.confirmation.bookingRef : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center py-10"
    >
      <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-olive/10 mb-6">
        <CheckCircle2 className="h-8 w-8 text-olive" />
      </div>
      <h2 className="font-heading text-2xl md:text-3xl text-charcoal mb-3">
        Your request is in!
      </h2>
      {bookingRef ? (
        <>
          <p className="text-charcoal/60 max-w-md mx-auto mb-2">
            We've received your booking request and sent a confirmation to your email. Our team
            will reach out within 24 hours to finalize the details.
          </p>
          <p className="font-script text-ember text-2xl mb-8">Reference: {bookingRef}</p>
        </>
      ) : (
        <p className="text-charcoal/60 max-w-md mx-auto mb-8">
          We had trouble reaching our booking system, so your request was sent through our backup
          channel instead. Our team will follow up shortly to confirm the details.
        </p>
      )}
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Link to="/" className="btn-primary">
          Back to Home
        </Link>
        <Link to="/menu" className="btn-outline">
          Browse the Menu
        </Link>
      </div>
    </motion.div>
  );
}
