import React, { useState, useEffect } from 'react';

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

  return (
    <main className="relative h-full w-full flex items-center justify-center p-4 md:p-8 lg:p-12 overflow-hidden bg-black">
      
      {/* Background */}
      <div className="absolute inset-0 opacity-60">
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
      </div>

      <div className={`w-full max-w-6xl relative z-10 flex flex-col md:flex-row gap-8 items-center transform transition-all duration-1000 ${isActive ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}>
        
        {/* Description Panel (Left) */}
        <div className="w-full md:w-1/3 order-2 md:order-1 text-white space-y-6 bg-black/40 p-6 rounded-2xl backdrop-blur-md border border-white/10">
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
        </div>

        {/* Terminal Window (Right - Main Focus) */}
        <div className="w-full md:w-2/3 order-1 md:order-2">
           <div className="bg-[#1e1e1e] rounded-xl overflow-hidden shadow-2xl border border-gray-700 font-mono text-sm relative group">
              {/* Window Header */}
              <div className="bg-[#2d2d2d] px-4 py-2 flex items-center justify-between border-b border-black">
                 <div className="flex space-x-2">
                    <div className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-400 transition-colors"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-400 transition-colors"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500 hover:bg-green-400 transition-colors"></div>
                 </div>
                 <div className="text-gray-400 text-xs">server_manager.py — venv</div>
                 <div className="text-gray-500 text-xs">80x24</div>
              </div>

              {/* Code Content */}
              <div className="p-6 text-gray-300 leading-relaxed overflow-x-auto">
                 <div className="mb-4 text-gray-500 select-none"># Initializing server instance...</div>
                 <div>
                    <span className="text-purple-400">class</span> <span className="text-yellow-300">ServerManager</span>:
                 </div>
                 <div className="pl-4">
                    <span className="text-purple-400">def</span> <span className="text-blue-400">__init__</span>(self, capacity: <span className="text-teal-400">int</span>):
                    <div className="pl-4">
                       self.capacity = capacity <span className="text-gray-500"># Max connections</span><br/>
                       self.active_connections = <span className="text-orange-400">0</span>
                    </div>
                 </div>
                 <div className="pl-4 mt-2">
                    <span className="text-purple-400">def</span> <span className="text-blue-400">handle_request</span>(self):
                    <div className="pl-4">
                       <span className="text-purple-400">if</span> self.active_connections &lt; self.capacity:
                       <div className="pl-4">
                          self.active_connections += <span className="text-orange-400">1</span><br/>
                          <span className="text-blue-300">print</span>(<span className="text-green-300">{'f"[INFO] Connection accepted. Active: {self.active_connections}"'}</span>)<br/>
                          <span className="text-purple-400">return</span> <span className="text-blue-400">True</span>
                       </div>
                       <span className="text-blue-300">print</span>(<span className="text-red-400">"[WARN] Server overload! Request dropped."</span>)<br/>
                       <span className="text-purple-400">return</span> <span className="text-blue-400">False</span>
                    </div>
                 </div>
                 
                 {/* Cursor Animation */}
                 <div className="mt-4 flex items-center gap-2">
                    <span className="text-green-500">➜</span>
                    <span className="text-blue-400">~/projects</span>
                    <span className="w-2 h-4 bg-gray-400 animate-pulse block"></span>
                 </div>
              </div>
              
              {/* Reflection Shine */}
              <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-white/5 to-transparent pointer-events-none"></div>
           </div>
        </div>

      </div>
    </main>
  );
};

export default ServerSimSlide;