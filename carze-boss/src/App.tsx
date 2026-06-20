import React, { useState, useEffect } from 'react';
import { BEATS, LICENSES } from './data';
import { Beat, CartItem, LicenseOption } from './types';
import synthEngine from './lib/synth';

// Modular layouts imports
import TopNavBar from './components/TopNavBar';
import HeroSection from './components/HeroSection';
import StatsBar from './components/StatsBar';
import BeatsCatalog from './components/BeatsCatalog';
import LicensesSection from './components/LicensesSection';
import AboutSection from './components/AboutSection';
import FAQSection from './components/FAQSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import BottomPlayer from './components/BottomPlayer';
import CartDrawer from './components/CartDrawer';

export default function App() {
  const [activeBeat, setActiveBeat] = useState<Beat | null>(BEATS[0]); // Startup thumbnail initialized to Midnight Rain
  const [isPlaying, setIsPlaying] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [volume, setVolume] = useState(0.7);

  // Sync volume state changes down to synthetic engine volume
  useEffect(() => {
    synthEngine.setVolume(volume);
  }, [volume]);

  // Handle active stream loop play states
  const handlePlayPauseBeat = (beat: Beat) => {
    if (activeBeat?.id === beat.id) {
      if (isPlaying) {
        synthEngine.stop();
        setIsPlaying(false);
      } else {
        synthEngine.start(beat.audioUrl, beat.bpm);
        setIsPlaying(true);
      }
    } else {
      synthEngine.stop();
      setActiveBeat(beat);
      synthEngine.start(beat.audioUrl, beat.bpm);
      setIsPlaying(true);
    }
  };

  const handleGlobalPlayPause = () => {
    if (!activeBeat) return;
    if (isPlaying) {
      synthEngine.stop();
      setIsPlaying(false);
    } else {
      synthEngine.start(activeBeat.audioUrl, activeBeat.bpm);
      setIsPlaying(true);
    }
  };

  const handleNextBeat = () => {
    if (!activeBeat) return;
    const currentIndex = BEATS.findIndex((b) => b.id === activeBeat.id);
    const nextIndex = (currentIndex + 1) % BEATS.length;
    const nextBeat = BEATS[nextIndex];
    
    synthEngine.stop();
    setActiveBeat(nextBeat);
    if (isPlaying) {
      synthEngine.start(nextBeat.audioUrl, nextBeat.bpm);
    }
  };

  const handlePrevBeat = () => {
    if (!activeBeat) return;
    const currentIndex = BEATS.findIndex((b) => b.id === activeBeat.id);
    const prevIndex = (currentIndex - 1 + BEATS.length) % BEATS.length;
    const prevBeat = BEATS[prevIndex];
    
    synthEngine.stop();
    setActiveBeat(prevBeat);
    if (isPlaying) {
      synthEngine.start(prevBeat.audioUrl, prevBeat.bpm);
    }
  };

  // Add items direct to cart with preselected Premium option
  const handleAddToCart = (beat: Beat) => {
    const defaultLicense = LICENSES.find((l) => l.id === 'premium') || LICENSES[0];
    
    // Check if item of that license is already added to avoid duplication
    const exists = cart.some(
      (item) => item.beat.id === beat.id && item.license.id === defaultLicense.id
    );

    if (exists) {
      setIsCartOpen(true);
      return;
    }

    setCart([...cart, { beat, license: defaultLicense }]);
    setIsCartOpen(true);
  };

  // Add active beat with custom license selected directly from licensing grid
  const handleSelectLicense = (license: LicenseOption) => {
    const beatToLink = activeBeat || BEATS[0];

    const exists = cart.some(
      (item) => item.beat.id === beatToLink.id && item.license.id === license.id
    );

    if (exists) {
      setIsCartOpen(true);
      return;
    }

    setCart([...cart, { beat: beatToLink, license }]);
    setIsCartOpen(true);
  };

  const handleRemoveCartItem = (indexToRemove: number) => {
    setCart(cart.filter((_, idx) => idx !== indexToRemove));
  };

  const handleUpdateCartItemLicense = (indexToUpdate: number, newLicense: LicenseOption) => {
    setCart(
      cart.map((item, idx) => 
        idx === indexToUpdate ? { ...item, license: newLicense } : item
      )
    );
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleScrollToSection = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="font-sans text-[#e5e2e1] bg-[#141313] min-h-screen pb-24 overflow-x-hidden selection:bg-[#a148fa]/60 selection:text-white">
      {/* Top persistent header */}
      <TopNavBar 
        cart={cart}
        onOpenCart={() => setIsCartOpen(true)}
        onScrollTo={handleScrollToSection}
      />

      {/* Hero introduction screen */}
      <HeroSection 
        onExplore={() => handleScrollToSection('beats')}
        onCustomProduction={() => handleScrollToSection('contact')}
      />

      {/* Social stats divider */}
      <StatsBar />

      {/* Interactive Beats grid */}
      <BeatsCatalog 
        activeBeat={activeBeat}
        isPlaying={isPlaying}
        onPlayPauseBeat={handlePlayPauseBeat}
        onAddToCart={handleAddToCart}
      />

      {/* Licensing options cards */}
      <LicensesSection 
        onSelectLicense={handleSelectLicense}
      />

      {/* Artistic Biography */}
      <AboutSection />

      {/* Accordion FAQs */}
      <FAQSection />

      {/* Contact Forms message panel */}
      <ContactSection />

      {/* Standard brand footer */}
      <Footer />

      {/* Drawer Shopping basket overlay */}
      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onRemoveItem={handleRemoveCartItem}
        onUpdateLicense={handleUpdateCartItemLicense}
        onClearCart={handleClearCart}
      />

      {/* Floating play manager dashboard bar */}
      <BottomPlayer 
        activeBeat={activeBeat}
        isPlaying={isPlaying}
        onPlayPause={handleGlobalPlayPause}
        onNext={handleNextBeat}
        onPrev={handlePrevBeat}
        onAddToCart={handleAddToCart}
        volume={volume}
        onVolumeChange={setVolume}
      />
    </div>
  );
}
