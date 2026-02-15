import React, { useState, useEffect } from 'react';

interface HeroSlideProps {
  isActive: boolean;
  onNext: () => void;
  customImages?: string[];
}

const HeroSlide: React.FC<HeroSlideProps> = ({ isActive, onNext, customImages }) => {
  const [currentImgIndex, setCurrentImgIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Set<string>>(new Set());

  // Filter images that haven't failed yet
  const availableImages = (customImages || []).filter(src => !failedImages.has(src));

  // Slideshow Logic: Only if more than 1 image is available and slide is active
  useEffect(() => {
    if (isActive) {
      // Optional: Reset to first image when entering slide
      setCurrentImgIndex(0);

      if (availableImages.length > 1) {
        const interval = setInterval(() => {
          setCurrentImgIndex(prev => (prev + 1) % availableImages.length);
        }, 5000);
        return () => clearInterval(interval);
      }
    }
  }, [isActive, availableImages.length]);

  const handleImageError = (src: string) => {
    setFailedImages(prev => {
      const newSet = new Set(prev);
      newSet.add(src);
      return newSet;
    });
  };

  return (
    <main className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden">
      
      {/* Background Container */}
      <div className="absolute inset-0 z-0">
        {/* 1. Default Fallback (Solid White instead of placeholder) */}
        {availableImages.length === 0 && (
          <div className="absolute inset-0 bg-white" />
        )}

        {/* 2. Custom Slideshow Images */}
        {availableImages.map((src, idx) => (
             <img 
               key={src}
               src={src} 
               alt={`Background ${idx}`} 
               onError={() => handleImageError(src)}
               className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${idx === currentImgIndex ? 'opacity-100' : 'opacity-0'}`}
               style={{ zIndex: 1 }}
             />
        ))}
        
        {/* Gradient Overlay for Readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-white/40 to-white/90" style={{ zIndex: 2 }}></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-google-blue/20 rounded-full blur-[100px] animate-float mix-blend-multiply z-10"></div>

      {/* Content */}
      <div className={`relative z-20 flex flex-col items-center text-center max-w-5xl px-6 transition-all duration-1000 transform ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        
        {/* Content Container (Glassmorphism Removed) */}
        <div className="p-8 md:p-12 rounded-3xl">
          {/* Tag */}
          <div className="mb-8 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/70 border border-white/50 backdrop-blur-md shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-google-blue opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-google-blue"></span>
            </span>
            <span className="text-xs font-bold tracking-widest text-google-text uppercase">IT Student • 2nd Semester</span>
          </div>

          {/* Heading */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-tight mb-6 text-google-text drop-shadow-sm">
            <span className="block text-2xl md:text-3xl font-medium mb-2 tracking-normal text-gray-700">Good morning, I am</span>
            <span>Muhammad Fathir</span>
            <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-google-blue via-google-red to-google-yellow">
              Al Faruq
            </span>
          </h1>

          <div className="w-24 h-1.5 bg-gradient-to-r from-google-blue via-google-green to-google-yellow rounded-full my-6 opacity-90 mx-auto"></div>

          <p className="text-xl md:text-2xl text-gray-800 max-w-2xl font-normal leading-relaxed mx-auto">
            An <span className="text-google-blue font-bold">Information Technology</span> student at <span className="text-gray-900 font-bold border-b-2 border-google-yellow/50">UIN Salatiga</span>.
          </p>
        </div>

        <p className="text-sm md:text-base text-gray-600 mt-8 italic bg-white/60 px-6 py-2 rounded-full border border-white/40 backdrop-blur-md shadow-sm">
          "A tremendous honor to stand here among such remarkable people."
        </p>
      </div>
    </main>
  );
};

export default HeroSlide;