import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface ServerSimSlideProps {
  isActive: boolean;
  customImages?: string[];
}

const ServerSimSlide: React.FC<ServerSimSlideProps> = ({ isActive, customImages }) => {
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

  const codeLines = [
    { text: "# Initializing server instance...", color: "text-gray-500 italic", indent: 0 },
    { text: "class ServerManager:", color: "text-purple-400", indent: 0 },
    { text: "def __init__(self, capacity: int):", color: "text-purple-400", indent: 4 },
    { text: "self.capacity = capacity", color: "text-gray-300", indent: 8 },
    { text: "self.active_connections = 0", color: "text-gray-300", indent: 8 },
    { text: " ", text2: "", indent: 0 },
    { text: "def handle_request(self):", color: "text-purple-400", indent: 4 },
    { text: "if self.active_connections < self.capacity:", color: "text-purple-400", indent: 8 },
    { text: "self.active_connections += 1", color: "text-gray-300", indent: 12 },
    { text: "return True", color: "text-purple-400", indent: 12 }
  ];

  return (
    <main className="relative h-full w-full flex items-center justify-center p-4 md:p-8 lg:p-12 overflow-hidden bg-black">
      
      {/* Background with Motion */}
      <motion.div 
        initial={{ scale: 1.2, opacity: 0 }}
        animate={isActive ? { scale: 1, opacity: 0.6 } : { scale: 1.2, opacity: 0 }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0"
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

        {/* Dark overlay to make terminal pop */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" style={{ zIndex: 2 }}></div>
      </motion.div>

      <div className={`w-full max-w-6xl relative z-10 flex flex-col md:flex-row gap-8 items-center`}>
        
        {/* Description Panel (Left) */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="w-full md:w-1/3 order-2 md:order-1 text-white space-y-6 bg-black/40 p-6 rounded-2xl backdrop-blur-md border border-white/10"
        >
           <h1 className="text-3xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-google-blue to-cyan-400">
              Server Simulation
           </h1>
           <p className="text-gray-300 text-sm leading-relaxed">
             A creative Python application built for Basic Programming. It required managing active connections, server capacity, and request handling logic.
           </p>
           
           <div className="space-y-4 pt-4 border-t border-white/10">
              <div className="flex items-center justify-between">
                 <span className="text-xs font-mono text-gray-400 uppercase">Complexity</span>
                 <div className="flex gap-1">
                    {[1,2,3,4,5].map(i => <div key={i} className={`w-2 h-2 rounded-full ${i < 5 ? 'bg-green-500' : 'bg-gray-700'}`}></div>)}
                 </div>
              </div>
              <div className="flex items-center justify-between">
                 <span className="text-xs font-mono text-gray-400 uppercase">Language</span>
                 <span className="text-xs font-bold text-white bg-blue-600/30 px-2 py-1 rounded border border-blue-500/30">Python 3.11</span>
              </div>
           </div>
        </motion.div>

        {/* Terminal Window (Right - Main Focus) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8, rotateY: -10 }}
          animate={isActive ? { opacity: 1, scale: 1, rotateY: 0 } : { opacity: 0, scale: 0.8, rotateY: -10 }}
          transition={{ duration: 1.2, type: "spring", stiffness: 50, delay: 0.2 }}
          className="w-full md:w-2/3 order-1 md:order-2"
        >
           <div className="bg-[#1e1e1e] rounded-xl overflow-hidden shadow-2xl border border-gray-700 font-mono text-sm relative group">
              {/* Window Header */}
              <div className="bg-[#2d2d2d] px-4 py-2 flex items-center justify-between border-b border-black">
                 <div className="flex space-x-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                 </div>
                 <div className="text-gray-400 text-xs">server_manager.py</div>
                 <div className="text-gray-500 text-xs">80x24</div>
              </div>

              {/* Code Content with Typing Animation */}
              <div className="p-6 text-gray-300 leading-relaxed overflow-x-auto min-h-[320px]">
                 {codeLines.map((line, idx) => (
                   <motion.div 
                     key={idx}
                     initial={{ opacity: 0, x: -5 }}
                     animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: -5 }}
                     transition={{ delay: 0.6 + (idx * 0.1) }}
                     style={{ paddingLeft: `${line.indent * 4}px` }}
                     className="min-h-[1.5em]"
                   >
                     <span className={line.color}>{line.text}</span>
                   </motion.div>
                 ))}
                 
                 {/* Cursor Animation */}
                 <motion.div 
                    initial={{ opacity: 0 }}
                    animate={isActive ? { opacity: 1 } : { opacity: 0 }}
                    transition={{ delay: 2 }}
                    className="mt-4 flex items-center gap-2"
                 >
                    <span className="text-green-500">➜</span>
                    <span className="text-blue-400">~/projects</span>
                    <motion.span 
                      animate={{ opacity: [1, 0] }}
                      transition={{ duration: 0.8, repeat: Infinity }}
                      className="w-2 h-4 bg-gray-400 block"
                    ></motion.span>
                 </motion.div>
              </div>
              
              {/* Reflection Shine */}
              <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-white/5 to-transparent pointer-events-none"></div>
           </div>
        </motion.div>

      </div>
    </main>
  );
};

export default ServerSimSlide;