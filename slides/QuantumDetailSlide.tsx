import React from 'react';
import { motion } from 'framer-motion';
import { Info, BarChart3, Binary, Target } from 'lucide-react';

interface QuantumDetailSlideProps {
  isActive: boolean;
}

const QuantumDetailSlide: React.FC<QuantumDetailSlideProps> = ({ isActive }) => {
  return (
    <main className="relative h-full w-full flex items-center justify-center overflow-hidden bg-black">
      {/* Deep Space Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.15)_0%,black_100%)] z-0" />
      
      {/* Animated Grid Floor */}
      <div 
        className="absolute inset-0 opacity-10 z-0" 
        style={{ 
          backgroundImage: 'linear-gradient(rgba(34,211,238,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.1) 1px, transparent 1px)', 
          backgroundSize: '80px 80px', 
          transform: 'perspective(1000px) rotateX(70deg) translateY(200px) scale(3)' 
        }} 
      />

      <section className="relative z-10 w-full max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center justify-between gap-12">
        
        {/* Left Side: Technical Specs */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="flex-1 space-y-6"
        >
          <div className="space-y-2">
            <h2 className="text-cyan-400 font-mono text-sm uppercase tracking-[0.3em] font-bold">Technical Implementation</h2>
            <h3 className="text-3xl md:text-5xl font-bold text-white tracking-tight">Qubit Visualization</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { icon: <Binary className="text-cyan-400" />, label: 'State Vector', val: '|ψ⟩ = α|0⟩ + β|1⟩' },
              { icon: <BarChart3 className="text-purple-400" />, label: 'Probability', val: 'P(0) = |α|²' },
              { icon: <Target className="text-emerald-400" />, label: 'Accuracy', val: 'High Fidelity' },
              { icon: <Info className="text-blue-400" />, label: 'Engine', val: 'Google Cirq' },
            ].map((item, i) => (
              <motion.div 
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                animate={isActive ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.5 + (i * 0.1) }}
                className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md"
              >
                <div className="flex items-center gap-3 mb-2">
                  {item.icon}
                  <span className="text-[10px] text-gray-400 uppercase tracking-widest">{item.label}</span>
                </div>
                <p className="text-lg font-mono text-white font-bold">{item.val}</p>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={isActive ? { opacity: 1 } : {}}
            transition={{ delay: 1 }}
            className="p-6 rounded-3xl bg-gradient-to-br from-cyan-500/10 to-purple-500/10 border border-white/10 backdrop-blur-xl"
          >
            <p className="text-gray-300 leading-relaxed font-light">
              This research utilized <span className="text-cyan-400 font-medium">Google Cirq</span> to simulate and visualize quantum circuits. 
              The Bloch Sphere representation allows us to see the <span className="text-purple-400 font-medium">Superposition</span> state 
              of a qubit before measurement.
            </p>
          </motion.div>
        </motion.div>

        {/* Right Side: LARGE BLOCH SPHERE */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8, rotateY: 30 }}
          animate={isActive ? { opacity: 1, scale: 1, rotateY: 0 } : { opacity: 0, scale: 0.8, rotateY: 30 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex-1 flex justify-center perspective-[1500px]"
        >
          <div className="relative w-72 h-72 md:w-[450px] md:h-[450px]">
             
             {/* Orbit Rings */}
             <motion.div 
               animate={{ rotateZ: 360, rotateX: 75 }}
               transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
               className="absolute inset-[-20%] border border-cyan-500/10 rounded-full"
             />
             <motion.div 
               animate={{ rotateZ: -360, rotateX: 45 }}
               transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
               className="absolute inset-[-10%] border border-purple-500/10 rounded-full"
             />

             {/* The Sphere Body */}
             <div className="w-full h-full rounded-full border border-cyan-500/30 bg-gradient-to-br from-cyan-500/20 via-transparent to-purple-500/20 backdrop-blur-md relative flex items-center justify-center shadow-[0_0_100px_rgba(34,211,238,0.15)]">
                
                {/* Axis Grid */}
                <div className="absolute w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />
                <div className="absolute h-full w-[1px] bg-gradient-to-b from-transparent via-cyan-500/40 to-transparent" />
                <div className="absolute w-[90%] h-[90%] border border-cyan-500/5 rounded-full transform rotate-x-[90deg]" />
                
                {/* Core Glow */}
                <motion.div 
                  animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="absolute w-1/3 h-1/3 bg-cyan-400 rounded-full blur-[80px]"
                />

                {/* State Vector (The Needle) */}
                <motion.div 
                   initial={{ rotate: 0 }}
                   animate={isActive ? { rotate: 45 } : { rotate: 0 }}
                   transition={{ duration: 3, ease: "easeInOut", delay: 1 }}
                   className="absolute bottom-1/2 left-1/2 w-1 h-[45%] bg-gradient-to-t from-cyan-400 via-white to-transparent origin-bottom transform -translate-x-1/2 z-10"
                >
                   <motion.div 
                     animate={{ boxShadow: ["0 0 10px white", "0 0 25px cyan", "0 0 10px white"] }}
                     transition={{ duration: 2, repeat: Infinity }}
                     className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white rounded-full shadow-[0_0_15px_rgba(255,255,255,1)]" 
                   />
                </motion.div>

                {/* Qubit Labels */}
                <div className="absolute -top-12 text-cyan-400 font-mono text-3xl font-bold drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]">|0⟩</div>
                <div className="absolute -bottom-12 text-cyan-400 font-mono text-3xl font-bold drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]">|1⟩</div>
             </div>
          </div>
        </motion.div>

      </section>

      {/* Footer Info */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={isActive ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 w-full text-center"
      >
         <p className="text-gray-500 font-mono text-[10px] tracking-[0.5em] uppercase">Computational Physics Research Lab</p>
      </motion.div>
    </main>
  );
};

export default QuantumDetailSlide;
