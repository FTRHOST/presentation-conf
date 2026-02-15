import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Cpu, Atom } from 'lucide-react';

interface QuantumSlideProps {
  isActive: boolean;
  customImages?: string[];
}

const paperImages = [
  '/paper1.png',
  '/paper2.png',
  '/paper3.png',
  '/paper4.png',
  '/paper5.png',
  '/paper6.png',
];

const QuantumSlide: React.FC<QuantumSlideProps> = ({ isActive, customImages }) => {
  const [currentImgIndex, setCurrentImgIndex] = useState(0);
  const [paperIndex, setPaperIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Set<string>>(new Set());
  const [isZoomFinished, setIsZoomFinished] = useState(false);

  const availableImages = (customImages || []).filter(src => !failedImages.has(src));

  useEffect(() => {
    if (isActive) {
      setCurrentImgIndex(0);
      setPaperIndex(0);
      setIsZoomFinished(false);
      
      // Background rotation
      if (availableImages.length > 1) {
        const interval = setInterval(() => {
          setCurrentImgIndex(prev => (prev + 1) % availableImages.length);
        }, 5000);
        return () => clearInterval(interval);
      }
    }
  }, [isActive, availableImages.length]);

  // Paper stack rotation
  useEffect(() => {
    if (isActive && isZoomFinished) {
      const interval = setInterval(() => {
        setPaperIndex(prev => (prev + 1) % paperImages.length);
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [isActive, isZoomFinished]);

  const handleImageError = (src: string) => {
    setFailedImages(prev => {
      const newSet = new Set(prev);
      newSet.add(src);
      return newSet;
    });
  };

  return (
    <main className="relative z-10 w-full h-full flex flex-col items-center justify-center overflow-hidden bg-white">
      
      {/* Background - Cinematic Zoom Out */}
      <motion.div 
        initial={{ scale: 1.4, opacity: 0 }}
        animate={isActive ? { scale: 1, opacity: 1 } : { scale: 1.4, opacity: 0 }}
        transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 z-0"
      >
        {availableImages.length === 0 && <div className="absolute inset-0 bg-gray-50" />}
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
        <div className="absolute inset-0 bg-white/80 backdrop-blur-[2px]" style={{ zIndex: 2 }}></div>
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent" style={{ zIndex: 3 }}></div>
      </motion.div>

      <section className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center h-full">
        
        {/* Left Column: Text Content */}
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
            <span className="text-cyan-600 font-bold text-5xl opacity-30 select-none">05</span>
            <div className="h-[2px] w-12 bg-cyan-500"></div>
            <span className="text-cyan-700 font-bold tracking-wider text-xs uppercase bg-cyan-50 px-3 py-1 rounded-full border border-cyan-100">Quantum Research</span>
          </motion.div>

          <div className="space-y-4">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="text-4xl lg:text-6xl font-bold leading-tight text-gray-900 drop-shadow-sm"
            >
              Quantum <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-blue-500 italic font-serif">Simulators</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={isActive ? { opacity: 1 } : { opacity: 0 }}
              transition={{ delay: 1.2, duration: 1 }}
              className="text-gray-700 font-medium text-lg leading-relaxed max-w-lg bg-white/40 p-6 rounded-2xl backdrop-blur-md border border-white/50 shadow-sm"
            >
              Implementation and Analysis of <span className="text-cyan-600 font-bold">Deutsch-Jozsa</span> and <span className="text-blue-600 font-bold">QFT</span> Algorithms. 
              Exploring quantum advantage using <span className="text-cyan-500">Google Cirq</span> framework.
            </motion.p>
            
            <div className="flex gap-4">
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                transition={{ delay: 1.4 }}
                className="flex items-center gap-2 text-[10px] font-bold text-gray-500 uppercase tracking-widest bg-white/50 px-4 py-2 rounded-lg border border-gray-100 backdrop-blur-sm"
              >
                <Cpu size={14} className="text-cyan-500" />
                Cirq & Qsim
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                transition={{ delay: 1.5 }}
                className="flex items-center gap-2 text-[10px] font-bold text-gray-500 uppercase tracking-widest bg-white/50 px-4 py-2 rounded-lg border border-gray-100 backdrop-blur-sm"
              >
                <Atom size={14} className="text-blue-500" />
                State Vectors
              </motion.div>
            </div>

            {/* Collaboration Logos */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isActive ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
              transition={{ delay: 1.7, duration: 1 }}
              className="mt-8 pt-6 border-t border-gray-100/50"
            >
              <img 
                src="/logocirq.png" 
                alt="Cirq, Google AI Quantum, and Google Research Logos" 
                className="h-20 md:h-28 w-auto object-contain opacity-90 hover:opacity-100 transition-opacity"
              />
            </motion.div>
          </div>
        </motion.div>

        {/* Right Column: Moving Paper Stack Animation */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isActive ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          onAnimationComplete={() => setIsZoomFinished(true)}
          className="relative order-1 lg:order-2 flex justify-center items-center h-[500px] lg:h-[600px] w-full"
        >
          {/* Scientific Circular Decoration */}
          <motion.div 
            animate={isActive ? { rotate: 360 } : {}}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="absolute w-[400px] h-[400px] md:w-[500px] md:h-[500px] border border-cyan-500/10 rounded-full z-0 pointer-events-none"
          />
          
          <div className="relative w-full max-w-[380px] h-[500px] perspective-[1000px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={paperIndex}
                initial={{ x: 100, opacity: 0, rotate: 10, scale: 0.9 }}
                animate={{ x: 0, opacity: 1, rotate: 0, scale: 1 }}
                exit={{ x: -100, opacity: 0, rotate: -10, scale: 0.9 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="absolute w-full h-full bg-white shadow-2xl rounded-lg overflow-hidden border border-gray-100 flex flex-col"
              >
                <img 
                  src={paperImages[paperIndex]} 
                  alt={`Paper page ${paperIndex + 1}`}
                  className="w-full h-full object-contain p-2"
                />
                
                {/* Paper Badge */}
                <div className="absolute top-4 right-4 z-20 flex items-center gap-2 px-3 py-1.5 bg-cyan-600 text-white rounded-full text-[10px] font-bold tracking-widest shadow-lg">
                  <FileText size={12} />
                  PAGE {paperIndex + 1}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Back Cards (Stacked look) */}
            <div className="absolute inset-0 -z-10 translate-x-4 translate-y-4 bg-white/40 border border-gray-200 rounded-lg shadow-sm"></div>
            <div className="absolute inset-0 -z-20 translate-x-8 translate-y-8 bg-white/20 border border-gray-200 rounded-lg shadow-sm"></div>

            {/* Floating Info Badge */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-6 -right-6 lg:-right-10 z-30 bg-white p-5 rounded-2xl border border-gray-100 shadow-xl max-w-[180px]"
            >
              <div className="flex items-center gap-2 mb-2 text-cyan-600">
                <FileText size={16} />
                <span className="text-[10px] font-bold uppercase tracking-widest">Simulation</span>
              </div>
              <p className="text-xs font-bold text-gray-800 leading-tight">
                Results and discussion of each algorithm implementation.
              </p>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Decorative Accents */}
      <div className="absolute top-1/4 left-10 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

    </main>
  );
};

export default QuantumSlide;
