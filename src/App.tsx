import { MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { AmenitiesAndGallery } from './components/AmenitiesAndGallery';
import { DiningShowcase } from './components/DiningShowcase';
import { FaqAndVisitSection } from './components/FaqAndVisitSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { LocationBand } from './components/LocationBand';
import { Navbar } from './components/Navbar';
import { ResidenceWings } from './components/ResidenceWings';
import { ReviewsSection } from './components/ReviewsSection';
import { BELLEVIE_INFO } from './data/bellevieData';

export function App() {
  const [selectedWing, setSelectedWing] = useState<'girls' | 'boys'>('girls');
  const [tourRoom, setTourRoom] = useState<string>('Twin Sharing Residence');

  const handleSelectRoomForTour = (wing: 'girls' | 'boys', roomName: string) => {
    setSelectedWing(wing);
    setTourRoom(roomName);
    const visitSection = document.getElementById('visit');
    if (visitSection) {
      visitSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#faf7f2] text-[#1f1b16]">
      <Navbar />
      <main>
        <Hero />
        <ResidenceWings
          selectedWing={selectedWing}
          onSelectWing={setSelectedWing}
          onSelectRoomForTour={handleSelectRoomForTour}
        />
        <LocationBand />
        <DiningShowcase />
        <AmenitiesAndGallery />
        <ReviewsSection />
        <FaqAndVisitSection
          preselectedWing={selectedWing}
          preselectedRoom={tourRoom}
        />
      </main>
      <Footer />

      <a
        href={BELLEVIE_INFO.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Belle Vie PG on WhatsApp"
        className="fixed right-4 bottom-4 z-40 inline-flex h-11 w-11 items-center justify-center gap-2 rounded-[12px] border border-[#2e5244]/20 bg-[#2e5244] text-[13px] font-medium text-[#faf7f2] shadow-[0_8px_24px_rgba(31,27,22,0.16)] transition-colors duration-150 hover:bg-[#234135] sm:right-5 sm:bottom-5 sm:h-12 sm:w-auto sm:px-4"
      >
        <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={1.6} />
        <span className="hidden sm:inline">WhatsApp desk</span>
      </a>
    </div>
  );
}

export default App;
