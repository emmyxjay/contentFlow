'use client';

import { useState } from 'react';
import { Header } from '@/app/components/header';
import { Footer } from '@/app/components/footer';
import { BookingWizard } from '@/app/components/booking/wizard';

export default function BookPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />
      <main className="flex-1">
        <BookingWizard />
      </main>
      <Footer />
    </div>
  );
}
