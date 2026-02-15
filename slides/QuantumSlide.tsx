import React, { useState, useEffect } from 'react';

interface QuantumSlideProps {
  isActive: boolean;
  customImages?: string[];
}

const QuantumSlide: React.FC<QuantumSlideProps> = ({ isActive, customImages }) => {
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
    <main className="relative z-10 w-full h-full flex flex-col justify-between p-6 md:p-12 overflow-hidden bg-black">
      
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
              className={`absolute inset-0 w-full h-full object-cover opacity-60 transition-opacity duration-1000 ${idx === currentImgIndex ? 'opacity-60' : 'opacity-0'}`}
              style={{ zIndex: 1 }}
            />
        ))}

         <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent" style={{ zIndex: 2 }}></div>
      </div>

      <div className="flex-1 flex flex-col md:flex-row items-center justify-center relative w-full max-w-7xl mx-auto z-10">
        
        {/* Left Info Panel - Glass Card */}
        <div className={`md:w-1/3 z-20 order-2 md:order-1 mt-8 md:mt-0 relative transition-all duration-1000 delay-300 ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
           <div className="backdrop-blur-xl bg-black/40 p-8 rounded-2xl relative border border-white/10 shadow-2xl">
              <div className="absolute top-0 right-0 p-4 opacity-100">
                 <span className="material-icons-round text-cyan-400 text-4xl bg-cyan-900/30 p-2 rounded-full border border-cyan-500/30">psychology</span>
              </div>
              
              <h2 className="text-3xl font-bold mb-4 text-white">Quantum Algorithm</h2>
              
              <div className="mb-6 border-l-2 border-cyan-500 pl-4">
                 <p className="text-xs text-cyan-400 font-bold uppercase tracking-wider mb-1">Collaboration</p>
                 <p className="text-sm text-gray-200 font-medium">With Ms. Juwita Artanti Kusumaningtyas<br/><span className="text-gray-400 text-xs font-normal">(Head of Study Program)</span></p>
              </div>
              
              <p className="text-gray-300 font-light leading-relaxed mb-6 text-sm md:text-base">
                 My proudest achievement. We successfully presented this at a 'Call for Paper' event. It applied concepts from <span className="text-cyan-400 font-semibold">Google Cirq</span> and <span className="text-purple-400 font-semibold">Linear Algebra</span> to visualize the Bloch Sphere.
              </p>
              
              <div className="grid grid-cols-2 gap-4">
                 <div className="bg-white/5 p-3 rounded-lg border border-white/10">
                    <div className="text-xs text-gray-400 uppercase tracking-wider mb-1 font-bold">Framework</div>
                    <div className="text-sm font-medium text-white">Google Cirq</div>
                 </div>
                 <div className="bg-white/5 p-3 rounded-lg border border-white/10">
                    <div className="text-xs text-gray-400 uppercase tracking-wider mb-1 font-bold">Math</div>
                    <div className="text-sm font-medium text-purple-300">Linear Algebra</div>
                 </div>
              </div>
           </div>
        </div>

        {/* Sphere Visualization */}
        <div className={`md:w-2/3 h-[400px] md:h-[600px] flex items-center justify-center relative order-1 md:order-2 perspective-[1000px] transition-all duration-1000 delay-500 ${isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}>
           {/* HUD Data */}
           <div className="absolute top-10 right-20 hidden md:block animate-pulse-slow">
              <div className="flex items-center gap-2 px-3 py-1 rounded bg-black/50 border border-cyan-500/30 backdrop-blur-md">
                 <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-ping"></div>
                 <span className="text-xs font-mono text-cyan-400 font-bold">Bloch Sphere: |ψ⟩ = α|0⟩ + β|1⟩</span>
              </div>
           </div>
           
           <div className="relative w-64 h-64 md:w-96 md:h-96 animate-float">
              {/* Orbit Rings */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] border border-dashed border-cyan-500/20 rounded-full animate-spin-slow"></div>
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-dashed border-purple-500/20 rounded-full animate-spin-slow" style={{ animationDirection: 'reverse', animationDuration: '25s' }}></div>

              {/* Sphere */}
              <div className="w-full h-full rounded-full border border-cyan-500/30 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 backdrop-blur-sm relative flex items-center justify-center shadow-[0_0_50px_rgba(34,211,238,0.2)]">
                 {/* Internal Grid */}
                 <div className="absolute w-full h-[1px] bg-cyan-500/30"></div>
                 <div className="absolute h-full w-[1px] bg-cyan-500/30"></div>
                 <div className="absolute w-3/4 h-3/4 border border-cyan-500/20 rounded-full transform rotate-45"></div>
                 
                 {/* Vector */}
                 <div className="absolute bottom-1/2 left-1/2 w-0.5 h-[45%] bg-gradient-to-t from-cyan-400 to-white origin-bottom transform -translate-x-1/2 rotate-[30deg] shadow-[0_0_15px_rgba(34,211,238,0.8)] z-10">
                    <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-white rounded-full shadow-[0_0_10px_white]"></div>
                 </div>
                 
                 <div className="absolute -top-8 text-cyan-400 font-mono text-lg font-bold">|0⟩</div>
                 <div className="absolute -bottom-8 text-cyan-400 font-mono text-lg font-bold">|1⟩</div>
              </div>
           </div>
        </div>
      </div>
    </main>
  );
};

export default QuantumSlide;