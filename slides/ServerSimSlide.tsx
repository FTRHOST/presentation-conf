import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ServerSimSlideProps {
  isActive: boolean;
  customImages?: string[];
}

const TypewriterText = ({ text, delay = 0, onComplete }: { text: string, delay?: number, onComplete?: () => void }) => {
  const [displayedText, setDisplayedText] = useState("");
  
  useEffect(() => {
    let timeout: NodeJS.Timeout;
    if (delay >= 0) {
      timeout = setTimeout(() => {
        let i = 0;
        const interval = setInterval(() => {
          setDisplayedText(text.slice(0, i + 1));
          i++;
          if (i >= text.length) {
            clearInterval(interval);
            if (onComplete) onComplete();
          }
        }, 50);
      }, delay);
    }
    return () => clearTimeout(timeout);
  }, [text, delay]);

  return <span>{displayedText}</span>;
};

const ServerSimSlide: React.FC<ServerSimSlideProps> = ({ isActive }) => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!isActive) {
      setStep(0);
      return;
    }

    // Sequence timing
    const timers = [
      setTimeout(() => setStep(1), 1500), // Start typing '1'
      setTimeout(() => setStep(2), 2500), // Switch to Deploy Menu
      setTimeout(() => setStep(3), 3500), // Type ID '01'
      setTimeout(() => setStep(4), 4500), // Type Name 'Test'
      setTimeout(() => setStep(5), 5500), // Type Location 'id'
      setTimeout(() => setStep(6), 6500), // Show Success
      setTimeout(() => setStep(7), 8000), // Show Final Dashboard
    ];

    return () => timers.forEach(t => clearTimeout(t));
  }, [isActive]);

  const asciiHeader = `   ______ __                     __  __  __
  / ____// /____  __  __ ____   / / / / / /__  __
 / /    / // __ \\/ / / // __ \\ / / / / / // / / /
/ /___ / // /_/ // /_/ // /_/ // /_/ // // /_/ /
\\____//_/ \\____/ \\__,_//_____/ \\____//_/ \\__,_/
       -- SERVER MANAGEMENT SIMULATOR BY FTR--`;

  const menuOptions = (
    <div className="space-y-1 mt-4">
      <p className="font-bold">COMMAND CENTER:</p>
      <p>
        <span className="text-google-green">[1] Deploy Server</span>{"   "}
        <span className="text-google-blue">[2] Config Server</span>{"   "}
        <span className="text-google-red">[3] Terminasi Server</span>
      </p>
      <p>[4] Search          [5] Analitik        [6] Sortir</p>
      <p><span className="text-google-yellow">[7] Save & Exit</span>     [Enter] Refresh</p>
    </div>
  );

  return (
    <main className="relative h-full w-full flex items-center justify-center p-6 md:p-12 overflow-hidden bg-white">
      <div className="w-full max-w-6xl relative z-10 flex flex-col lg:flex-row gap-12 items-center">
        
        {/* Left Info */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
          transition={{ duration: 1 }}
          className="w-full lg:w-1/3 space-y-6"
        >
           <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-google-blue/10 border border-google-blue/20 text-google-blue text-xs font-bold uppercase tracking-widest">
              Python CLI Application
           </div>
           <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900">
              Real-time <span className="text-google-blue">Cloud</span> Control
           </h1>
           <p className="text-gray-600 text-lg leading-relaxed">
             A complete infrastructure management suite. Experience seamless server orchestration with our high-performance Python terminal interface.
           </p>
        </motion.div>

        {/* Terminal */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isActive ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.8 }}
          className="w-full lg:w-2/3"
        >
           <div className="bg-[#0d1117] rounded-2xl overflow-hidden shadow-[0_40px_120px_-20px_rgba(0,0,0,0.5)] border border-white/10 font-mono text-[9px] md:text-xs relative">
              <div className="bg-[#161b22] px-5 py-3 flex items-center justify-between border-b border-white/5 text-gray-500">
                 <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
                    <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
                    <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
                 </div>
                 <span className="text-[10px] uppercase font-bold tracking-widest">ftr@cloud-manager: ~/simulator</span>
                 <div className="w-10"></div>
              </div>

              <div className="p-6 md:p-10 text-gray-300 min-h-[480px]">
                 <pre className="text-cyan-400 font-bold mb-6 leading-tight whitespace-pre">
                    {asciiHeader}
                 </pre>

                 <div className="relative">
                    <AnimatePresence mode="wait">
                       {/* Scene 1: Initial Dashboard */}
                       {(step === 0 || step === 1) && (
                         <motion.div key="sc1" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                            <p className="text-google-yellow mb-4">Belum ada server yang aktif. Silakan deploy server baru.</p>
                            {menuOptions}
                            <div className="mt-6 flex items-center gap-2">
                               <span className="text-cyan-400 font-bold">root@cloud-manager:~$</span>
                               {step === 1 ? <TypewriterText text="1" /> : null}
                               <motion.span animate={{ opacity: [1, 0] }} transition={{ duration: 0.8, repeat: Infinity }} className="w-2 h-4 bg-gray-500" />
                            </div>
                         </motion.div>
                       )}

                       {/* Scene 2: Deploy Menu */}
                       {(step >= 2 && step <= 6) && (
                         <motion.div key="sc2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-2 text-sm">
                            <p className="text-cyan-400 font-bold mb-4">--- ➕ DEPLOY SERVER BARU ---</p>
                            <p>ID Server (unik) : {step >= 3 ? <TypewriterText text="01" /> : <motion.span animate={{ opacity: [1, 0] }} transition={{ duration: 0.8, repeat: Infinity }} className="w-2 h-4 bg-gray-500 inline-block align-middle" />}</p>
                            {step >= 3 && <p>Nama Server    : {step >= 4 ? <TypewriterText text="Test" /> : <motion.span animate={{ opacity: [1, 0] }} transition={{ duration: 0.8, repeat: Infinity }} className="w-2 h-4 bg-gray-500 inline-block align-middle" />}</p>}
                            {step >= 4 && <p>Lokasi Datacenter: {step >= 5 ? <TypewriterText text="id" /> : <motion.span animate={{ opacity: [1, 0] }} transition={{ duration: 0.8, repeat: Infinity }} className="w-2 h-4 bg-gray-500 inline-block align-middle" />}</p>}
                            
                            {step >= 6 && (
                              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-google-green font-bold mt-6">
                                Server berhasil di-deploy!
                              </motion.p>
                            )}
                         </motion.div>
                       )}

                       {/* Scene 3: Final Table */}
                       {step === 7 && (
                         <motion.div key="sc3" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                            <pre className="leading-relaxed">
{`ID       | NAMA SERVER     | LOKASI     | STATUS     | CPU LOAD           | RAM LOAD           | UPTIME
---------------------------------------------------------------------------------------------------------
01       | Test            | id         | `}<span className="text-google-green">● Aktif</span>{`    | [██░░░░░░░░]  24.6% | [█░░░░░░░░░]  11.7% | 1s
---------------------------------------------------------------------------------------------------------`}
                            </pre>
                            {menuOptions}
                            <div className="mt-6 flex items-center gap-2">
                               <span className="text-cyan-400 font-bold">root@cloud-manager:~$</span>
                               <motion.span animate={{ opacity: [1, 0] }} transition={{ duration: 0.8, repeat: Infinity }} className="w-2 h-4 bg-gray-500" />
                            </div>
                         </motion.div>
                       )}
                    </AnimatePresence>
                 </div>
              </div>
           </div>
        </motion.div>
      </div>
    </main>
  );
};

export default ServerSimSlide;