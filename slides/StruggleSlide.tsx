import React, { useState, useEffect } from 'react';
import { MapPin, Users } from 'lucide-react';

interface StruggleSlideProps {
  isActive: boolean;
  customImages?: string[];
}

const StruggleSlide: React.FC<StruggleSlideProps> = ({ isActive, customImages }) => {
  const [currentImgIndex, setCurrentImgIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Set<string>>(new Set());

  // Filter images that haven't failed yet
  const availableImages = (customImages || []).filter(src => !failedImages.has(src));

  useEffect(() => {
    if (isActive) {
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
    <main className="relative w-full h-full flex flex-col justify-center overflow-hidden z-0">
      
      {/* Background Container */}
      <div className="absolute inset-0 z-0">
        {/* Default Fallback (Solid White instead of placeholder) */}
        {availableImages.length === 0 && (
          <div className="absolute inset-0 bg-white" />
        )}

        {/* Custom Images Overlay */}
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

        {/* Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent" style={{ zIndex: 2 }}></div>
      </div>

      {/* Content Container */}
      <section className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12 flex flex-col lg:flex-row items-center lg:items-center h-full">
        
        {/* Text Content in Glass Panel */}
        <div className={`flex-1 max-w-xl p-8 lg:p-10 rounded-2xl backdrop-blur-xl bg-white/10 border border-white/20 shadow-2xl transition-all duration-1000 delay-300 ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
          
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-google-green/20 border border-google-green/30 w-fit mb-6">
            <span className="w-2 h-2 rounded-full bg-google-green animate-pulse"></span>
            <span className="text-xs font-bold uppercase tracking-widest text-white">Why UIN Salatiga?</span>
          </div>
          
          <h1 className="text-4xl lg:text-5xl font-bold leading-tight tracking-tight text-white mb-6">
            A Culture of <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-google-green to-emerald-300">Tolerance & Peace</span>
          </h1>
          
          <p className="text-lg text-gray-100 leading-relaxed font-light mb-6">
            I chose this university for its peaceful environment. Honestly, the early stages of IT were not easy. Coding felt incredibly difficult. But when the code finally runs, there is a deep sense of pride.
          </p>
          
          <div className="bg-black/30 p-4 rounded-xl border-l-4 border-google-green mb-6 backdrop-blur-sm">
            <p className="text-sm text-gray-200 italic">
              "Here, I found supportive friends and humble, friendly lecturers, which makes me feel right at home."
            </p>
          </div>
          
          <div className="flex flex-wrap gap-3">
            {['Peaceful Environment', 'Supportive Friends', 'Humble Lecturers'].map((item) => (
              <div key={item} className="px-4 py-2 rounded-full bg-white/10 border border-white/10 text-xs font-medium text-white backdrop-blur-md">
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Spacer to let the background image shine */}
        <div className="flex-1"></div>

      </section>

      {/* Floating Location Badge */}
      <div className="absolute bottom-10 right-10 bg-white/90 backdrop-blur-md px-4 py-2 rounded-lg shadow-lg flex items-center gap-2 z-20">
         <MapPin size={16} className="text-google-red" />
         <span className="text-xs font-bold text-gray-800">UIN Salatiga Campus</span>
      </div>
    </main>
  );
};

export default StruggleSlide;