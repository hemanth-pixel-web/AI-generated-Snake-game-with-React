import { Music2, Gamepad2, Settings } from 'lucide-react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { motion } from 'motion/react';

export default function App() {
  return (
    <main className="relative min-h-screen w-full flex items-center justify-center p-4 md:p-8 overflow-hidden select-none">
      {/* Background Ambience */}
      <div className="absolute inset-0 cyber-grid opacity-20 pointer-events-none" />
      <div className="scanline" />
      
      {/* Animated Atmosphere Blobs */}
      <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-neon-cyan/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute -bottom-[20%] -right-[10%] w-[50%] h-[50%] bg-neon-magenta/10 blur-[120px] rounded-full pointer-events-none" />

      {/* Header / Brand */}
      <div className="absolute top-8 left-8 hidden lg:flex flex-col gap-1 items-start">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-neon-cyan/20 rounded-lg">
            <Music2 className="w-6 h-6 text-neon-cyan" />
          </div>
          <h1 className="text-3xl font-display font-bold tracking-tighter text-white">
            NEON<span className="text-neon-cyan text-shadow">PULSE</span>
          </h1>
        </div>
        <p className="text-[10px] font-mono text-white/30 tracking-[0.3em] uppercase ml-12">
          v.2026 // Neural Protocol
        </p>
      </div>

      {/* Main Layout Container */}
      <div className="z-10 flex flex-col lg:flex-row items-center justify-center gap-12 w-full max-w-7xl">
        
        {/* Left Side: Game Stage */}
        <motion.div 
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex-1 flex justify-center"
        >
          <div className="relative group">
            {/* Title for Mobile */}
            <div className="lg:hidden flex items-center gap-2 mb-6 justify-center">
              <Gamepad2 className="w-5 h-5 text-neon-cyan" />
              <h2 className="text-2xl font-display font-bold text-white tracking-widest uppercase">
                HYPER<span className="text-neon-cyan">SNAKE</span>
              </h2>
            </div>
            
            <SnakeGame />
          </div>
        </motion.div>

        {/* Right Side: Music & Stats */}
        <motion.div 
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="lg:w-[320px] flex flex-col gap-6"
        >
          {/* Section Header */}
          <div className="hidden lg:flex items-center gap-2 px-4 py-2 border-l border-neon-magenta/50 bg-neon-magenta/5">
            <Music2 className="w-4 h-4 text-neon-magenta" />
            <span className="text-[10px] font-mono text-neon-magenta font-bold tracking-[0.2em] uppercase">
              Audio Core Loaded
            </span>
          </div>

          <MusicPlayer />

          {/* System Info Widget */}
          <div className="hidden lg:block p-4 rounded-2xl bg-white/[0.02] border border-white/10 font-mono text-[10px] text-white/40 space-y-3">
             <div className="flex justify-between items-center">
                <span>SYSTEM STATUS</span>
                <span className="text-neon-cyan">NOMINAL</span>
             </div>
             <div className="h-[1px] w-full bg-white/10" />
             <div className="flex justify-between items-center">
                <span>LATENCY</span>
                <span className="text-white/60">12MS</span>
             </div>
             <div className="flex justify-between items-center">
                <span>DATA RATE</span>
                <span className="text-white/60">1.2 GB/S</span>
             </div>
          </div>
        </motion.div>

      </div>

      {/* Navigation / Bottom Bar */}
      <div className="absolute bottom-8 left-0 right-0 hidden lg:flex justify-between px-12 pointer-events-none">
         <div className="flex gap-8 text-[10px] font-mono text-white/20 tracking-widest uppercase">
            <span>© 2026 DIGITAL DREAMS</span>
            <span>OS: NEON-LINK v1.4</span>
         </div>
         <div className="flex gap-4 items-center">
            <Settings className="w-4 h-4 text-white/20 pointer-events-auto cursor-pointer hover:text-white transition-colors" />
            <div className="h-4 w-[1px] bg-white/20" />
            <span className="text-[10px] font-mono text-white/20 uppercase tracking-widest">
              SECURE CONNECTION
            </span>
         </div>
      </div>
    </main>
  );
}
