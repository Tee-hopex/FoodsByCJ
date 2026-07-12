import { Helmet } from 'react-helmet-async';
import Hero from '@/components/sections/Hero';
import BrandStoryTeaser from '@/components/sections/BrandStoryTeaser';
import MenuPreview from '@/components/sections/MenuPreview';
import TestimonialsPreview from '@/components/sections/TestimonialsPreview';
import CTABanner from '@/components/sections/CTABanner';
import { SITE_URL } from '@/lib/config';

export default function HomePage() {
  return (
    <>
      <Helmet>
        <title>Foods by CJ — Bespoke Catering for Every Occasion</title>
        <meta
          name="description"
          content="Foods by CJ delivers bespoke catering for weddings, corporate events, and private celebrations. Explore our menu and book your event today."
        />
        {SITE_URL && <link rel="canonical" href={SITE_URL} />}
      </Helmet>
      <Hero />
      <BrandStoryTeaser />
      <MenuPreview />
      <TestimonialsPreview />
      <CTABanner />
    </>
  );
}
