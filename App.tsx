import React, { useState, useEffect, useCallback, useRef } from 'react';
import HeroSlide from './slides/HeroSlide';
import StruggleSlide from './slides/StruggleSlide';
import SmartPosterSlide from './slides/SmartPosterSlide';
import SmartPosterDetailSlide from './slides/SmartPosterDetailSlide';
import ServerSimSlide from './slides/ServerSimSlide';
import QuantumSlide from './slides/QuantumSlide';
import QuantumDetailSlide from './slides/QuantumDetailSlide';
import ContactSlide from './slides/ContactSlide';
import { Maximize, Minimize } from 'lucide-react';

const TOTAL_SLIDES = 8;

// MANUAL IMAGE CONFIGURATION
// These paths correspond to files in your project's 'public' folder.
// The app will attempt to load these. If a file is missing, it will gracefully fall back to the default background.
const SLIDE_CONFIG: Record<number, string[]> = {
  0: ["/1a.png", "/1b.png", "/1c.png"], // Slide 1 (Hero)
  1: ["/2a.png", "/2b.png", "/2c.png", "/2d.png", "/2e.png"], // Slide 2 (Struggle)
  2: ["/3a.png", "/3b.png", "/3c.png"], // Slide 3 (Smart Poster)
  3: [],                                 // Slide 4 (Smart Poster Detail)
  4: ["/4a.png", "/4b.png", "/4c.png"], // Slide 5 (Server Sim)
  5: ["/5a.png", "/5b.png", "/5c.png"], // Slide 6 (Quantum)
  6: [],                                 // Slide 7 (Quantum Detail)
  7: ["/6a.png", "/6b.png", "/6c.png"], // Slide 8 (Contact)
};

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const hasInteractedRef = useRef(false);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => Math.min(prev + 1, TOTAL_SLIDES - 1));
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => Math.max(prev - 1, 0));
  }, []);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((err) => {
        console.warn(`Fullscreen request failed: ${err.message}`);
      });
    } else {
      document.exitFullscreen().catch((err) => {
        console.warn(`Exit fullscreen failed: ${err.message}`);
      });
    }
  };

  // Sync state with actual fullscreen changes (e.g. via Esc key)
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  // Attempt to enter fullscreen on FIRST user interaction only
  // Note: Browsers STRICTLY require a user gesture (click, keypress) to allow fullscreen.
  const handleInteraction = useCallback(() => {
    if (hasInteractedRef.current) return;
    
    const doc = document.documentElement;
    if (!document.fullscreenElement) {
      doc.requestFullscreen()
        .then(() => {
           hasInteractedRef.current = true;
        })
        .catch((err) => {
          // This will fail if the interaction is not considered a direct user gesture
          console.debug('Initial automatic fullscreen blocked by browser:', err.message);
        });
    } else {
      hasInteractedRef.current = true;
    }
  }, []);

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Trigger interaction logic on key press (valid user gesture)
      handleInteraction();

      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        nextSlide();
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        prevSlide();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide, handleInteraction]);

  // Handle wheel navigation with debounce
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (isScrolling) return;
      
      if (e.deltaY > 50) {
        setIsScrolling(true);
        nextSlide();
        setTimeout(() => setIsScrolling(false), 1000);
      } else if (e.deltaY < -50) {
        setIsScrolling(true);
        prevSlide();
        setTimeout(() => setIsScrolling(false), 1000);
      }
    };

    window.addEventListener('wheel', handleWheel);
    return () => window.removeEventListener('wheel', handleWheel);
  }, [isScrolling, nextSlide, prevSlide]);

  // Helper to generate the cinematic apple-style transition classes
  // OPTIMIZATION: Removed 'blur-xl' from inactive state. Blurring full screen elements is extremely heavy on GPU.
  const getSlideClass = (index: number) => {
    const isActive = currentSlide === index;
    // Base: Absolute positioning + Smooth Cubic Bezier Transition
    // will-change-transform helps browser optimize rendering layers
    const base = "absolute inset-0 w-full h-full transition-all duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform";
    
    if (isActive) {
      // Active: In Focus, Normal Scale
      return `${base} opacity-100 scale-100 z-10 pointer-events-auto`;
    }
    
    // Inactive: Faded out, Zoomed in slightly (to create depth when fading in).
    // Removed blur-xl to fix performance lag.
    return `${base} opacity-0 scale-105 z-0 pointer-events-none`;
  };

  return (
    <div 
      className="bg-background-light text-google-text font-display h-screen w-screen overflow-hidden relative selection:bg-google-blue selection:text-white"
      onClick={handleInteraction} // Trigger fullscreen on first click
    >
      {/* Background Noise Texture */}
      <div className="absolute inset-0 z-50 bg-noise pointer-events-none opacity-30 mix-blend-multiply"></div>

      {/* Control Buttons (Fullscreen Only) */}
      <div className="fixed top-6 right-6 z-[70] flex gap-3">
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleFullscreen();
          }}
          className="p-3 rounded-full bg-white/10 border border-white/20 text-gray-600 hover:text-google-blue hover:bg-white backdrop-blur-md shadow-md transition-all duration-300 group"
          aria-label="Toggle Fullscreen"
        >
          {isFullscreen ? 
            <Minimize size={20} className="group-hover:scale-90 transition-transform" /> : 
            <Maximize size={20} className="group-hover:scale-110 transition-transform" />
          }
        </button>
      </div>

      {/* Main Content Area - Z-Stack Layout */}
      <div className="relative w-full h-full">
        <div className={getSlideClass(0)}>
          <HeroSlide isActive={currentSlide === 0} onNext={nextSlide} customImages={SLIDE_CONFIG[0]} />
        </div>
        <div className={getSlideClass(1)}>
          <StruggleSlide isActive={currentSlide === 1} customImages={SLIDE_CONFIG[1]} />
        </div>
        <div className={getSlideClass(2)}>
          <SmartPosterSlide isActive={currentSlide === 2} customImages={SLIDE_CONFIG[2]} />
        </div>
        <div className={getSlideClass(3)}>
          <SmartPosterDetailSlide isActive={currentSlide === 3} />
        </div>
        <div className={getSlideClass(4)}>
          <ServerSimSlide isActive={currentSlide === 4} customImages={SLIDE_CONFIG[4]} />
        </div>
        <div className={getSlideClass(5)}>
          <QuantumSlide isActive={currentSlide === 5} customImages={SLIDE_CONFIG[5]} />
        </div>
        <div className={getSlideClass(6)}>
          <QuantumDetailSlide isActive={currentSlide === 6} />
        </div>
        <div className={getSlideClass(7)}>
          <ContactSlide isActive={currentSlide === 7} customImages={SLIDE_CONFIG[7]} />
        </div>
      </div>

      {/* Global Navigation Dots - Premium Glassmorphism */}
      <div className="fixed bottom-8 left-0 w-full flex justify-center z-[60]">
        <div className="flex items-center gap-4 bg-white/10 px-6 py-3 rounded-full border border-white/20 backdrop-blur-2xl shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] transition-all hover:bg-white/20 hover:scale-105">
          {Array.from({ length: TOTAL_SLIDES }).map((_, index) => (
            <button
              key={index}
              onClick={(e) => {
                e.stopPropagation();
                goToSlide(index);
              }}
              className={`rounded-full transition-all duration-500 ease-out ${
                currentSlide === index
                  ? 'w-12 h-1.5 bg-google-blue shadow-[0_0_15px_rgba(66,133,244,0.6)]'
                  : 'w-1.5 h-1.5 bg-white/40 hover:bg-white/80'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
