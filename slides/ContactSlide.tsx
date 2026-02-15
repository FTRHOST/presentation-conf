import React, { useState, useEffect } from 'react';

interface ContactSlideProps {
  isActive: boolean;
  customImages?: string[];
}

const ContactSlide: React.FC<ContactSlideProps> = ({ isActive, customImages }) => {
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
    <main className="relative h-full w-full overflow-hidden flex flex-col justify-center items-center z-10">
      
      {/* Background */}
      <div className="absolute inset-0 z-0">
         {/* Default Fallback (Solid White instead of placeholder) */}
         {availableImages.length === 0 && (
            <div className="absolute inset-0 bg-white" />
         )}
         
         {/* Custom Images */}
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

         <div className="absolute inset-0 bg-black/40" style={{ zIndex: 2 }}></div>
      </div>

      <div className={`relative z-10 max-w-4xl w-full px-6 transition-all duration-1000 ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
         
         <div className="backdrop-blur-md bg-white/10 border border-white/20 p-10 md:p-16 rounded-3xl text-center shadow-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-white text-sm font-bold mb-8">
               <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
               The Future Awaits
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white pb-6 drop-shadow-lg">
               Thank You.
            </h1>
            
            <div className="max-w-2xl mx-auto space-y-6">
              <p className="text-xl md:text-2xl text-gray-200 leading-relaxed font-light">
                 "I hope we continue to learn and prove that our beloved university can compete on the global stage."
              </p>
              <div className="h-[1px] w-24 bg-white/30 mx-auto"></div>
              <p className="text-lg text-cyan-200 font-medium italic">
                 As the Dean of the Faculty said, we must adapt to this uncertain world and its rapid changes.
              </p>
            </div>

            <div className="mt-12 flex items-center justify-center gap-6">
               <div className="flex items-center gap-4 bg-black/30 px-6 py-3 rounded-full border border-white/10 hover:bg-black/50 transition-colors cursor-pointer">
                  <img 
                    src="/pp.png" 
                    alt="Muhammad Fathir Al Faruq" 
                    className="w-12 h-12 rounded-full object-cover border-2 border-white/20 shadow-lg"
                  />
                  <div className="text-left">
                     <div className="text-sm font-bold text-white">Muhammad Fathir Al Faruq</div>
                     <div className="text-xs text-gray-400 font-medium">UIN Salatiga</div>
                  </div>
               </div>
            </div>
         </div>
      
      </div>
    </main>
  );
};

export default ContactSlide;