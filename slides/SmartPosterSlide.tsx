import React, { useEffect, useState } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { Zap } from 'lucide-react';

interface SmartPosterSlideProps {
  isActive: boolean;
  customImages?: string[];
}

const SmartPosterSlide: React.FC<SmartPosterSlideProps> = ({ isActive, customImages }) => {
  const controls = useAnimation();
  const [currentImgIndex, setCurrentImgIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Set<string>>(new Set());

  // Filter images that haven't failed yet
  const availableImages = (customImages || []).filter(src => !failedImages.has(src));

  // Cast motion.div to any to avoid TypeScript errors with 'animate' and 'initial' props
  const MotionDiv = motion.div as any;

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

  useEffect(() => {
    if (!isActive) return;

    let isMounted = true;
    
    const sequence = async () => {
      while (isMounted) {
        // Move phone to poster
        await controls.start({
          y: 0,
          scale: 1,
          rotate: 0,
          opacity: 1,
          transition: { duration: 1.2, type: "spring", stiffness: 50 }
        });
        
        // Tap effect (Wait)
        await new Promise(r => setTimeout(r, 800));
        
        if (!isMounted) break;

        // Move away
        await controls.start({
          y: 80,
          opacity: 0,
          transition: { duration: 0.8, ease: "easeInOut" }
        });
        
        await new Promise(r => setTimeout(r, 200));
      }
    };
    
    sequence();
    return () => { isMounted = false; };
  }, [controls, isActive]);

  return (
    <main className="flex-grow flex items-center justify-center relative w-full h-full px-4 sm:px-8 lg:px-24 overflow-hidden">
      
      {/* Background Image */}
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

         <div className="absolute inset-0 bg-white/80 backdrop-blur-sm" style={{ zIndex: 2 }}></div>
         <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent" style={{ zIndex: 3 }}></div>
      </div>

      <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center relative z-10 pt-20 lg:pt-0" style={{ zIndex: 10 }}>
        
        {/* Left Column: Text */}
        <div className={`flex flex-col gap-6 lg:gap-8 order-2 lg:order-1 transition-all duration-1000 ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="flex items-center gap-3">
            <span className="text-google-blue font-bold text-5xl opacity-50 select-none">01</span>
            <div className="h-[2px] w-12 bg-google-blue"></div>
            <span className="text-google-blue font-bold tracking-wider text-sm uppercase bg-blue-50 px-2 py-1 rounded">First Semester</span>
          </div>
          <div className="space-y-4">
            <h1 className="text-4xl lg:text-6xl font-bold leading-tight text-gray-900 drop-shadow-sm">
              Beyond <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-google-blue to-cyan-500">Theory</span>
            </h1>
            <p className="text-gray-700 font-medium text-lg leading-relaxed max-w-lg bg-white/40 p-4 rounded-lg backdrop-blur-sm border border-white/50 shadow-sm">
              My journey led me to understand Operating Systems and network systems. I built several exciting projects, such as a <span className="text-google-blue font-bold">Smart Poster integrated with NFC</span>.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {['Linux & Windows', 'Networks', 'NFC Tech', 'AI Integration'].map(tech => (
              <span key={tech} className="px-4 py-1.5 rounded-full text-xs font-bold bg-white text-gray-800 border border-gray-200 shadow-md transform hover:scale-105 transition-transform">{tech}</span>
            ))}
          </div>
        </div>

        {/* Right Column: Visual */}
        <div className={`relative order-1 lg:order-2 flex justify-center items-center h-[500px] w-full transition-all duration-1000 delay-300 ${isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
          
          <div className="relative h-full w-full max-w-[400px] perspective-[1000px] flex items-center justify-center">
            
            {/* The Poster */}
            <div className="absolute w-64 h-96 bg-gray-900 border border-gray-800 rounded-xl shadow-[0_35px_60px_-15px_rgba(0,0,0,0.5)] flex flex-col p-2 transform rotate-y-[-10deg] rotate-x-[5deg] transition-transform duration-500 hover:rotate-y-0 hover:rotate-x-0">
               <div className="w-full h-full bg-gradient-to-br from-slate-800 to-black rounded-lg overflow-hidden relative group">
                  <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(68,68,68,.2)_50%,transparent_75%,transparent_100%)] bg-[length:250%_250%,100%_100%] bg-[position:-100%_0,0_0] opacity-20"></div>
                  
                  <div className="relative z-10 h-full flex flex-col justify-between p-5 border border-white/5 m-1 rounded">
                     <div className="flex justify-between items-start">
                       <div className="text-[9px] font-mono text-cyan-400 border border-cyan-500/50 px-2 py-0.5 rounded backdrop-blur-sm">NFC TAG INSIDE</div>
                     </div>
                     
                     <div className="text-center space-y-2 mt-4">
                       <div className="text-3xl font-bold text-white tracking-widest drop-shadow-md">SMART<br/>POSTER</div>
                       <div className="text-[10px] text-gray-500 font-mono">13.56 MHz FREQUENCY</div>
                     </div>
                     
                     <div className="flex justify-center flex-grow items-center">
                       <div className="w-20 h-20 rounded-full border border-white/10 flex items-center justify-center bg-white/5 backdrop-blur-md animate-pulse">
                          <Zap className="text-cyan-400" size={32} />
                       </div>
                     </div>

                     <div className="text-[8px] text-center text-slate-600 font-mono">UIN SALATIGA • IT DEPT</div>
                  </div>
               </div>
            </div>

            {/* The Phone */}
            <MotionDiv 
              animate={controls}
              initial={{ opacity: 0, y: 80 }}
              className="absolute w-40 h-72 bg-white border-[6px] border-gray-800 rounded-[2rem] shadow-2xl z-20 flex flex-col items-center overflow-hidden"
              style={{ boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)' }}
            >
               <div className="w-20 h-5 bg-black rounded-b-lg absolute top-0 z-30"></div>
               
               <div className="w-full h-full bg-gray-50 relative">
                  <div className="absolute inset-0 flex flex-col items-center justify-center opacity-60">
                     <div className="text-2xl text-gray-800 font-bold mb-2 font-mono">SCAN</div>
                     <div className="text-[9px] text-gray-500 font-mono text-center px-4">Ready to read NDEF message</div>
                  </div>

                  <MotionDiv 
                    className="absolute inset-0 bg-white flex flex-col items-center justify-center p-3 text-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 0, 1, 1, 0] }}
                    transition={{ duration: 2, repeat: Infinity, times: [0, 0.45, 0.5, 0.9, 1] }}
                  >
                    <div className="w-10 h-10 bg-google-blue rounded-full flex items-center justify-center mb-3 shadow-lg shadow-blue-200">
                      <Zap className="text-white" size={20} fill="white" />
                    </div>
                    <h3 className="text-black font-bold text-sm leading-tight mb-1">Tag Detected</h3>
                    <p className="text-gray-500 text-[8px] font-mono border bg-gray-100 px-2 py-0.5 rounded">Payload: 24 bytes</p>
                  </MotionDiv>
               </div>
            </MotionDiv>
          </div>

        </div>
      </div>
    </main>
  );
};

export default SmartPosterSlide;