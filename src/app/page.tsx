'use client';

import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Loader } from '@/components/common/Loader';
import { Navbar } from '@/components/common/Navbar';
import { Hero } from '@/components/sections/Hero';
import { Services } from '@/components/sections/Services';
import { BookTapSection } from '@/components/sections/BookTapSection';  // ✅ Correct
import { NewTrending } from '@/components/sections/NewTrending';
import { Pricing } from '@/components/sections/Pricing';
import { PersonalBrand } from '@/components/sections/PersonalBrand';
import BookShelfSection from '@/components/sections/shelf';  // ✅ lowercase 's'
import { BooksShowcase } from '@/components/sections/BooksShowcase';
import { CardsSpreadSection } from '@/components/sections/CardsSpreadSection';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { VideoReviewsSection } from '@/components/sections/VideoReviewsSection';
import { FAQs } from '@/components/sections/FAQs';
import { Footer } from '@/components/common/Footer';

export default function Home() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && <Loader onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <main className="min-h-screen bg-black text-white overflow-hidden">
          <Hero />
          <Services />
          <PersonalBrand />
          <BookTapSection />
          <BookShelfSection /> 
               {/* ✅ Component name same rahega */}
          <BooksShowcase />
          <CardsSpreadSection />
          <TestimonialsSection />
          <VideoReviewsSection />
          <NewTrending />
          <Pricing />
          <FAQs />
        </main>
      )}
    </>
  );
}