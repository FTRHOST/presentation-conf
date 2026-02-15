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
      await controls.set({ y: 600, x: 0, opacity: 0 });
      
      // 2. Move phone to EXACT CENTER
      await controls.start({
        y: 0,
        x: 0,
        scale: 1.1,
        opacity: 1,
        transition: { duration: 1.5, type: "spring", stiffness: 40, delay: 0.5 }
      });
      
      // 3. WAIT 2 SECONDS for scanning simulation
      await new Promise(r => setTimeout(r, 2000));
      
      // 4. Reveal video and start playing
      setIsScanning(false);
      setShowVideo(true);
      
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
        initial={{ scale: 0.8, opacity: 0 }}
        animate={isActive ? { scale: 1, opacity: 1 } : { scale: 0.8, opacity: 0 }}
        transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 h-[90vh] aspect-[1587/2245] shadow-[0_20px_50px_rgba(0,0,0,0.1)] rounded-lg overflow-hidden border border-gray-100"
      >
        <img 
          src="/smartposter.png" 
          alt="Cyber Bullying Smart Poster" 
          className="w-full h-full object-contain"
        />
        
        {/* Subtle Scan Overlay */}
        <motion.div 
          animate={{ y: ["-100%", "100%"] }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 bg-gradient-to-b from-transparent via-google-blue/5 to-transparent pointer-events-none"
        />
      </motion.div>

      {/* Interactive Scanner UI (Phone) - CENTERED OVERLAY */}
      <motion.div 
        animate={controls}
        initial={{ opacity: 0, y: 600, x: 0, scale: 0.9 }}
        className="absolute w-72 h-[550px] bg-black border-[8px] border-slate-900 rounded-[3rem] shadow-[0_50px_100px_rgba(0,0,0,0.3)] z-30 flex flex-col items-center overflow-hidden"
      >
         <div className="w-24 h-6 bg-black rounded-b-xl absolute top-0 z-40"></div>
         
         <div className="w-full h-full relative flex flex-col items-center justify-center bg-black">
            
            {/* 1. SCANNING STATE */}
            <motion.div 
              animate={{ opacity: isScanning ? 1 : 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-10 bg-black"
            >
                <div className="text-2xl text-white font-bold mb-2 font-mono tracking-tighter animate-pulse">
                   SCANNING...
                </div>
                <div className="text-[10px] text-slate-500 font-mono uppercase tracking-widest">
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
                 initial={{ y: 20, opacity: 0 }}
                 animate={showVideo ? { y: 0, opacity: 1 } : {}}
                 transition={{ delay: 0.5 }}
                 className="absolute bottom-6 left-0 w-full flex justify-center"
               >
                  <div className="bg-google-blue/90 backdrop-blur-md px-4 py-1.5 rounded-full flex items-center gap-2 shadow-lg border border-white/20">
                     <Zap size={14} className="text-white fill-white" />
                     <span className="text-white text-[10px] font-bold uppercase tracking-tight">AI Shield Active</span>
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