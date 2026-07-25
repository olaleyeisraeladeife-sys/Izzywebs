import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectGrid } from './components/ProjectGrid';
import { BookingService } from './components/BookingService';
import { ProjectEstimator } from './components/ProjectEstimator';
import { ProcessSection } from './components/ProcessSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FaqSection } from './components/FaqSection';
import { AdminBookingPortal } from './components/AdminBookingPortal';
import { Footer } from './components/Footer';
import { Booking } from './types';
import { X } from 'lucide-react';

export default function App() {
  const [activeNavTab, setActiveNavTab] = useState<string>('projects');
  
  // Persistence for booked appointments
  const [bookings, setBookings] = useState<Booking[]>(() => {
    try {
      const saved = localStorage.getItem('izzywebs_bookings') || localStorage.getItem('alex_morgan_bookings');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Failed to load saved bookings', e);
    }
    return [];
  });

  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [adminPortalOpen, setAdminPortalOpen] = useState(false);

  const [preselectedServiceId, setPreselectedServiceId] = useState<string | null>(null);
  const [prefilledNotes, setPrefilledNotes] = useState<string | null>(null);
  const [estimatorDetails, setEstimatorDetails] = useState<Booking['estimatorDetails'] | undefined>(undefined);

  // Save bookings to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('izzywebs_bookings', JSON.stringify(bookings));
    } catch (e) {
      console.error('Failed to persist bookings', e);
    }
  }, [bookings]);

  const handleOpenBooking = (serviceId?: string) => {
    if (serviceId) {
      setPreselectedServiceId(serviceId);
    } else {
      setPreselectedServiceId(null);
    }
    setPrefilledNotes(null);
    setEstimatorDetails(undefined);
    setBookingModalOpen(true);
  };

  const handleBookWithEstimate = (summaryText: string, estimatorData: any) => {
    setPrefilledNotes(summaryText);
    setEstimatorDetails(estimatorData);
    setPreselectedServiceId(null);
    setBookingModalOpen(true);
  };

  const handleBookSimilarProject = (projectTitle: string) => {
    setPrefilledNotes(`I would like to discuss a project similar to "${projectTitle}".`);
    setPreselectedServiceId(null);
    setEstimatorDetails(undefined);
    setBookingModalOpen(true);
  };

  const handleBookingComplete = (newBooking: Booking) => {
    setBookings((prev) => [newBooking, ...prev]);
  };

  const handleUpdateStatus = (bookingId: string, newStatus: Booking['status']) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status: newStatus } : b))
    );
  };

  const handleDeleteBooking = (bookingId: string) => {
    setBookings((prev) => prev.filter((b) => b.id !== bookingId));
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-emerald-500 selection:text-slate-950 antialiased">
      
      {/* Navbar */}
      <Navbar
        activeTab={activeNavTab}
        setActiveTab={setActiveNavTab}
        onOpenBooking={() => handleOpenBooking()}
        onOpenAdmin={() => setAdminPortalOpen(true)}
        bookingCount={bookings.length}
      />

      {/* Main Content */}
      <main>
        {/* Hero Section */}
        <Hero
          onOpenBooking={() => handleOpenBooking()}
          onExploreProjects={() => {
            const el = document.getElementById('projects');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          onOpenEstimator={() => {
            const el = document.getElementById('estimator');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* Selected Works Portfolio Showcase */}
        <ProjectGrid onBookSimilar={handleBookSimilarProject} />

        {/* Embedded Interactive Booking Section */}
        <div className="bg-slate-950/90 py-12 border-t border-slate-900">
          <BookingService
            preselectedServiceId={preselectedServiceId}
            prefilledNotes={prefilledNotes}
            estimatorDetails={estimatorDetails}
            onBookingComplete={handleBookingComplete}
          />
        </div>

        {/* Cost & Timeline Estimator Calculator */}
        <ProjectEstimator onBookWithEstimate={handleBookWithEstimate} />

        {/* Process Section */}
        <ProcessSection />

        {/* Client Reviews */}
        <TestimonialsSection />

        {/* FAQ Section */}
        <FaqSection />
      </main>

      {/* Footer */}
      <Footer onOpenBooking={() => handleOpenBooking()} />

      {/* Floating Modal for Booking when opened from header/cards */}
      {bookingModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto animate-fadeIn">
          <div className="relative w-full max-w-4xl my-8">
            <BookingService
              preselectedServiceId={preselectedServiceId}
              prefilledNotes={prefilledNotes}
              estimatorDetails={estimatorDetails}
              onBookingComplete={handleBookingComplete}
              onClose={() => setBookingModalOpen(false)}
            />
          </div>
        </div>
      )}

      {/* Admin / Booking Portal Modal */}
      {adminPortalOpen && (
        <AdminBookingPortal
          bookings={bookings}
          onUpdateStatus={handleUpdateStatus}
          onDeleteBooking={handleDeleteBooking}
          onClose={() => setAdminPortalOpen(false)}
        />
      )}

    </div>
  );
}
