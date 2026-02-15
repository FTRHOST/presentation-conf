import React, { useEffect, useRef, useState } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { Zap } from 'lucide-react';

interface SmartPosterDetailSlideProps {
  isActive: boolean;
}

const SmartPosterDetailSlide: React.FC<SmartPosterDetailSlideProps> = ({ isActive }) => {
  const controls = useAnimation();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isScanning, setIsScanning] = useState(true);
  const [showVideo, setShowVideo] = useState(false);
  
  useEffect(() => {
    if (!isActive) {
      setIsScanning(true);
      setShowVideo(false);
      return;
    }

    const startSequence = async () => {
      // 1. Initial Position (Below screen, centered)
      await controls.set({ y: "100vh", x: 0, opacity: 0 });
      
      // 2. Move phone to CENTER
      await controls.start({
        y: 0,
        x: 0,
        scale: 1,
        opacity: 1,
        transition: { duration: 1.5, type: "spring", stiffness: 40, delay: 0.5 }
      });
      
      // 3. WAIT 2 SECONDS for scanning simulation
      await new Promise(r => setTimeout(r, 2000));
      
      // 4. Reveal video, SCALE UP to fit screen safely, and start playing
      setIsScanning(false);
      setShowVideo(true);
      
      controls.start({
        scale: 2.0, // Increased to 2.0 as requested
        transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] }
      });
      
      if (videoRef.current) {
        videoRef.current.currentTime = 0;
        videoRef.current.play().catch(() => {});
      }
    };

    startSequence();
  }, [controls, isActive]);

  return (
    <main className="relative h-full w-full flex items-center justify-center overflow-hidden bg-white">
      
      {/* High-Resolution Original Poster - Centered Background */}
      <motion.div 
        initial={{ scale: 0.8, opacity: 0, filter: "blur(0px)" }}
        animate={isActive ? { 
          scale: 1, 
          opacity: 1,
          filter: showVideo ? "blur(8px) brightness(0.9)" : "blur(0px) brightness(1)"
        } : { scale: 0.8, opacity: 0 }}
        transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 h-[85vh] aspect-[1587/2245] shadow-[0_20px_50px_rgba(0,0,0,0.1)] rounded-lg overflow-hidden border border-gray-100"
      >
        <img 
          src="/smartposter.png" 
          alt="Cyber Bullying Smart Poster" 
          className="w-full h-full object-contain"
        />
      </motion.div>

      {/* Interactive Scanner UI (Phone) - RESPONSIVE SIZE */}
      <motion.div 
        animate={controls}
        initial={{ opacity: 0, y: "100vh", x: 0, scale: 0.9 }}
        className="absolute aspect-[9/19.5] h-[45vh] bg-black border-[0.6vh] border-slate-900 rounded-[3vh] shadow-[0_5vh_10vh_rgba(0,0,0,0.3)] z-30 flex flex-col items-center overflow-hidden"
      >
         <div className="w-[30%] h-[4%] bg-black rounded-b-[1.5vh] absolute top-0 z-40"></div>
         
         <div className="w-full h-full relative flex flex-col items-center justify-center bg-black">
            
            {/* 1. SCANNING STATE */}
            <motion.div 
              animate={{ opacity: isScanning ? 1 : 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center p-[10%] text-center z-10 bg-black"
            >
                <div className="text-[3vh] text-white font-bold mb-[2vh] font-mono tracking-tighter animate-pulse">
                   SCANNING...
                </div>
                <div className="text-[1.2vh] text-slate-500 font-mono uppercase tracking-widest">
                   NFC Target Detected
                </div>
            </motion.div>

            {/* 2. VIDEO STATE */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: showVideo ? 1 : 0 }}
              className="absolute inset-0 z-20 bg-black"
            >
               <video 
                 ref={videoRef}
                 src="/iphone.webm" 
                 className="w-full h-full object-cover"
                 muted 
                 playsInline
               />
               
               {/* Success Badge Overlay */}
               <motion.div 
                 initial={{ y: "2vh", opacity: 0 }}
                 animate={showVideo ? { y: 0, opacity: 1 } : {}}
                 transition={{ delay: 0.5 }}
                 className="absolute bottom-[4vh] left-0 w-full flex justify-center"
               >
                  <div className="bg-google-blue/90 backdrop-blur-md px-[2vh] py-[0.8vh] rounded-full flex items-center gap-[1vh] shadow-lg border border-white/20">
                     <Zap size={12} className="text-white fill-white" />
                     <span className="text-white text-[1vh] font-bold uppercase tracking-tight">AI Shield Active</span>
                  </div>
               </motion.div>
            </motion.div>
         </div>
      </motion.div>

      {/* Light Ambient Overlay for White Theme */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(255,255,255,0.2)_100%)] z-20" />
    </main>
  );
};

export default SmartPosterDetailSlide;