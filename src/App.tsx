import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { OpeningScreen } from './components/OpeningScreen';
import { HeroSection } from './components/HeroSection';
import { MemoryCalendar } from './components/MemoryCalendar';
import { DaysCounter } from './components/DaysCounter';
import { PhotoGallery } from './components/PhotoGallery';
import { VideoMemories } from './components/VideoMemories';
import { SweetWords } from './components/SweetWords';
import { LoveLetter } from './components/LoveLetter';
import { InteractiveGift } from './components/InteractiveGift';
import { Timeline, Wishlist } from './components/Timeline';
import { Closing } from './components/Closing';
import { MusicPlayer } from './components/MusicPlayer';
import { Wave } from './components/Wave';

// Helper component to add waves over sections
const SectionWrapper = ({ 
  children, 
  bottomWaveColor 
}: { 
  children: React.ReactNode, 
  bottomWaveColor?: string 
}) => (
  <div className="relative">
    {children}
    {bottomWaveColor && (
      <Wave position="bottom" fillColor={bottomWaveColor} className="z-20 pointer-events-none" />
    )}
  </div>
);

function App() {
  const [isOpened, setIsOpened] = useState(false);

  return (
    <div className="relative overflow-x-hidden selection:bg-rose-blush selection:text-white">
      <AnimatePresence>
        {!isOpened && (
          <OpeningScreen onOpen={() => setIsOpened(true)} />
        )}
      </AnimatePresence>

      {isOpened && (
        <div className="animate-fade-in">
          <MusicPlayer />
          
          <SectionWrapper bottomWaveColor="text-ivory">
            <HeroSection />
          </SectionWrapper>
          
          <MemoryCalendar />
          
          <DaysCounter />
          
          <PhotoGallery />
          
          <VideoMemories />
          
          <SectionWrapper bottomWaveColor="text-warm-cream">
            <SweetWords />
          </SectionWrapper>
          
          <LoveLetter />
          
          <SectionWrapper bottomWaveColor="text-baby-pink">
            <InteractiveGift />
          </SectionWrapper>
          
          <Wishlist />
          
          <SectionWrapper bottomWaveColor="text-baby-pink">
            <Timeline />
          </SectionWrapper>
          
          <Closing />
        </div>
      )}
    </div>
  );
}

export default App;
