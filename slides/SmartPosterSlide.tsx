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
  const [isZoomFinished, setIsZoomFinished] = useState(false);

  // Filter images that haven't failed yet
  const availableImages = (customImages || []).filter(src => !failedImages.has(src));

  // Cast motion.div to any to avoid TypeScript errors
  const MotionDiv = motion.div as any;

  useEffect(() => {
    if (isActive) {
      setCurrentImgIndex(0);
      setIsZoomFinished(false); // Reset zoom state when entering

      if (availableImages.length > 1) {
        const interval = setInterval(() => {
          setCurrentImgIndex(prev => (prev + 1) % availableImages.length);
        }, 5000);
        return () => clearInterval(interval);
      }
    } else {
      setIsZoomFinished(false);
    }
  }, [isActive, availableImages.length]);

  const handleImageError = (src: string) => {
    setFailedImages(prev => {
      const newSet = new Set(prev);
      newSet.add(src);
      return newSet;
    });
  };

  // Phone/NFC Animation Loop - ONLY triggers after zoom is finished
  useEffect(() => {
    if (!isActive || !isZoomFinished) {
      controls.set({ opacity: 0, y: 80 }); // Ensure it stays hidden during zoom
      return;
    }

    let isMounted = true;
    const sequence = async () => {
      while (isMounted) {
        await controls.start({
          y: 0,
          scale: 1,
          rotate: 0,
          opacity: 1,
          transition: { duration: 1.2, type: "spring", stiffness: 50 }
        });
        await new Promise(r => setTimeout(r, 800));
        if (!isMounted) break;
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
  }, [controls, isActive, isZoomFinished]);

  return (
    <main className="flex-grow flex items-center justify-center relative w-full h-full px-4 sm:px-8 lg:px-24 overflow-hidden">
      
      {/* Background Image - Cinematic Zoom Out to Focus */}
      <motion.div 
        initial={{ scale: 1.4, opacity: 0 }}
        animate={isActive ? { scale: 1, opacity: 1 } : { scale: 1.4, opacity: 0 }}
        transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 z-0"
      >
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
      </motion.div>

      <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center relative z-10 pt-20 lg:pt-0" style={{ zIndex: 10 }}>
        
        {/* Left Column: Text - Delayed Entrance for AE Style */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
          className="flex flex-col gap-6 lg:gap-8 order-2 lg:order-1"
        >
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ delay: 0.8 }}
            className="flex items-center gap-3"
          >
            <span className="text-google-blue font-bold text-5xl opacity-50 select-none">01</span>
            <div className="h-[2px] w-12 bg-google-blue"></div>
            <span className="text-google-blue font-bold tracking-wider text-sm uppercase bg-blue-50 px-2 py-1 rounded">First Semester</span>
          </motion.div>

          <div className="space-y-4">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="text-4xl lg:text-6xl font-bold leading-tight text-gray-900 drop-shadow-sm"
            >
              Beyond <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-google-blue to-cyan-500">Theory</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={isActive ? { opacity: 1 } : { opacity: 0 }}
              transition={{ delay: 1.2, duration: 1 }}
              className="text-gray-700 font-medium text-lg leading-relaxed max-w-lg bg-white/40 p-4 rounded-lg backdrop-blur-sm border border-white/50 shadow-sm"
            >
              My journey led me to understand Operating Systems and network systems. I built several exciting projects, such as a <span className="text-google-blue font-bold">Smart Poster integrated with NFC</span>.
            </motion.p>
          </div>
        </motion.div>

        {/* Right Column: Visual - FOCUS ZOOM AREA */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.6, y: 50, rotateX: 20 }}
          animate={isActive ? { opacity: 1, scale: 1, y: 0, rotateX: 0 } : { opacity: 0, scale: 2.5, y: 0, rotateX: 0 }}
          transition={{ 
            duration: isActive ? 1.6 : 1.2, 
            ease: [0.16, 1, 0.3, 1], 
            delay: isActive ? 0.2 : 0 
          }}
          onAnimationComplete={() => setIsZoomFinished(true)}
          className="relative order-1 lg:order-2 flex justify-center items-center h-[500px] w-full"
        >
          
          <div className="relative h-full w-full max-w-[400px] perspective-[1000px] flex items-center justify-center">
            
            {/* The Poster */}
            <motion.div 
              initial={{ rotateY: 30 }}
              animate={isActive ? { rotateY: -10 } : { rotateY: 30 }}
              transition={{ duration: 2, ease: "easeOut" }}
              className="absolute w-64 h-96 bg-gray-900 border border-gray-800 rounded-xl shadow-[0_35px_60px_-15px_rgba(0,0,0,0.5)] flex flex-col p-2 rotate-x-[5deg]"
            >
               <div className="w-full h-full bg-gradient-to-br from-slate-800 to-black rounded-lg overflow-hidden relative group">
                  <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(68,68,68,.2)_50%,transparent_75%,transparent_100%)] bg-[length:250%_250%,100%_100%] bg-[position:-100%_0,0_0] opacity-20"></div>
                  
                  <div className="relative z-10 h-full flex flex-col justify-between p-5 border border-white/5 m-1 rounded">
                     <div className="flex justify-between items-start">
                       <div className="text-[9px] font-mono text-cyan-400 border border-cyan-500/50 px-2 py-0.5 rounded backdrop-blur-sm">NFC TAG INSIDE</div>
                     </div>
                     
                     <div className="text-center space-y-2 mt-4">
                       <div className="text-3xl font-bold text-white tracking-widest drop-shadow-md uppercase">SMART<br/>POSTER</div>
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
            </motion.div>

            {/* The Phone - WAITS FOR ZOOM FINISH */}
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
                    animate={isZoomFinished ? { opacity: [0, 1, 0] } : { opacity: 0 }}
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

        </motion.div>
      </div>
    </main>
  );
};

export default SmartPosterSlide;