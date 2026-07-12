import { Helmet } from 'react-helmet-async';
import PageHeader from '@/components/sections/PageHeader';
import BookingWizard from '@/components/booking/BookingWizard';

const BOOKING_HEADER_IMAGE =
  'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1800&q=80';

export default function BookingPage() {
  return (
    <>
      <Helmet>
        <title>Book Your Event — Foods by CJ</title>
        <meta
          name="description"
          content="Tell us about your event and we'll take care of the catering — weddings, corporate events, birthdays, and more."
        />
      </Helmet>

      <PageHeader
        eyebrow="Booking"
        title="Let's plan your event"
        subtitle="A few details now saves a lot of back-and-forth later. Takes about two minutes."
        image={BOOKING_HEADER_IMAGE}
      />

      <section className="section">
        <div className="container-custom max-w-2xl">
          <div className="card p-6 md:p-10">
            <BookingWizard />
          </div>
        </div>
      </section>
    </>
  );
}
