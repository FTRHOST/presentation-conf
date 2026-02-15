import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { Zap } from 'lucide-react';

interface SmartPosterDetailSlideProps {
  isActive: boolean;
}

const SmartPosterDetailSlide: React.FC<SmartPosterDetailSlideProps> = ({ isActive }) => {
  const controls = useAnimation();
  
  useEffect(() => {
    if (!isActive) return;

    let isMounted = true;
    const sequence = async () => {
      await new Promise(r => setTimeout(r, 800));
      
      while (isMounted) {
        // Move phone to focus on the QR/NFC area
        await controls.start({
          y: 150,
          x: -120,
          scale: 1.1,
          opacity: 1,
          transition: { duration: 1.5, type: "spring", stiffness: 40 }
        });
        
        await new Promise(r => setTimeout(r, 2000));
        
        if (!isMounted) break;

        await controls.start({
          y: 300,
          opacity: 0,
          transition: { duration: 1, ease: "easeInOut" }
        });
        
        await new Promise(r => setTimeout(r, 1000));
      }
    };
    sequence();
    return () => { isMounted = false; };
  }, [controls, isActive]);

  return (
    <main className="relative h-full w-full flex items-center justify-center overflow-hidden bg-black">
      {/* Dynamic Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-blue-900/20 z-0" />
      
      {/* High-Resolution Original Poster */}
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={isActive ? { scale: 1, opacity: 1 } : { scale: 0.8, opacity: 0 }}
        transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 h-[90vh] aspect-[1587/2245] shadow-[0_0_100px_rgba(139,92,246,0.3)] rounded-lg overflow-hidden border border-white/10"
      >
        <img 
          src="/smartposter.png" 
          alt="Cyber Bullying Smart Poster" 
          className="w-full h-full object-contain"
        />
        
        {/* Subtle Scan Overlay on the image */}
        <motion.div 
          animate={{ y: ["-100%", "100%"] }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-500/10 to-transparent pointer-events-none"
        />
      </motion.div>

      {/* Interactive Scanner UI (Phone) */}
      <motion.div 
        animate={controls}
        initial={{ opacity: 0, y: 300, x: -120, scale: 0.9 }}
        className="absolute w-64 h-[450px] bg-white border-[6px] border-gray-900 rounded-[3rem] shadow-2xl z-30 flex flex-col items-center overflow-hidden"
      >
         <div className="w-24 h-5 bg-black rounded-b-xl absolute top-0 z-40"></div>
         
         <div className="w-full h-full bg-slate-50 relative flex flex-col items-center justify-center p-6 text-center">
            <div className="text-2xl text-slate-800 font-bold mb-2 font-mono tracking-tighter animate-pulse">
               SCANNING...
            </div>
            <div className="text-[10px] text-slate-400 font-mono uppercase tracking-widest mb-8">
               NFC Target Detected
            </div>

            {/* Success State */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isActive ? { 
                opacity: [0, 0, 1, 1, 0],
                scale: [0.8, 0.8, 1, 1, 0.8]
              } : { opacity: 0 }}
              transition={{ duration: 4, repeat: Infinity, times: [0, 0.45, 0.55, 0.9, 1] }}
              className="absolute inset-0 bg-white flex flex-col items-center justify-center p-6"
            >
               <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mb-6 shadow-xl shadow-purple-200">
                  <Zap className="text-white" size={32} fill="white" />
               </div>
               <h3 className="text-xl text-black font-bold mb-1">Data Received</h3>
               <p className="text-[10px] text-slate-500 leading-tight">
                  "Cyber bullying adalah penindasan. Bersembunyi di balik layar gak buat dirimu aman!!!"
               </p>
               <div className="mt-4 px-3 py-1 bg-slate-100 rounded-full text-[8px] font-mono text-slate-400">
                  ID: ALPHA-TECHIES-2025
               </div>
            </motion.div>
         </div>
      </motion.div>

      {/* Cinematic Vignette */}
      <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_150px_rgba(0,0,0,0.8)] z-20" />
    </main>
  );
};

export default SmartPosterDetailSlide;
