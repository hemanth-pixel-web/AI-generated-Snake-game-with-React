import { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Music2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Track } from '../types';

const DUMMY_TRACKS: Track[] = [
  {
    id: '1',
    title: 'Cyber Dawn',
    artist: 'AI Voyager',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    cover: 'https://picsum.photos/seed/cyber/300/300'
  },
  {
    id: '2',
    title: 'Midnight Cruise',
    artist: 'Neon Pulse',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    cover: 'https://picsum.photos/seed/midnight/300/300'
  },
  {
    id: '3',
    title: 'Digital Horizon',
    artist: 'Synth Soul',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    cover: 'https://picsum.photos/seed/horizon/300/300'
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const handleNext = () => {
    setCurrentTrackIndex(prev => (prev + 1) % DUMMY_TRACKS.length);
    setProgress(0);
  };

  const handlePrev = () => {
    setCurrentTrackIndex(prev => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setProgress(0);
  };

  return (
    <div className="w-full max-w-[320px] bg-white/5 backdrop-blur-xl p-6 rounded-3xl neon-border-magenta">
      <audio 
        ref={audioRef} 
        src={currentTrack.url} 
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleNext}
      />

      {/* Album Art */}
      <div className="relative group mb-6">
        <motion.div 
          key={currentTrack.id}
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="aspect-square rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/10"
        >
          <img 
            src={currentTrack.cover} 
            alt={currentTrack.title} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-deep-obsidian/80 to-transparent" />
        </motion.div>
        
        {/* Visualizer bars */}
        <div className="absolute bottom-4 left-4 flex gap-1 h-8 items-end">
          {Array.from({ length: 6 }).map((_, i) => (
            <motion.div
              key={i}
              animate={isPlaying ? { height: [8, 24, 12, 32, 16] } : { height: 4 }}
              transition={{ repeat: Infinity, duration: 0.6 + i * 0.1, ease: 'easeInOut' }}
              className="w-1 bg-neon-magenta rounded-full"
            />
          ))}
        </div>
      </div>

      {/* Info */}
      <div className="mb-6 space-y-1">
        <h3 className="text-xl font-display font-bold text-white truncate drop-shadow-sm">
          {currentTrack.title}
        </h3>
        <p className="text-neon-magenta text-sm font-medium tracking-tight uppercase">
          {currentTrack.artist}
        </p>
      </div>

      {/* Progress */}
      <div className="space-y-2 mb-8">
        <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-neon-magenta shadow-[0_0_10px_rgba(255,0,255,0.6)]"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex justify-between text-[10px] font-mono text-white/30 uppercase tracking-widest">
            <span>{audioRef.current ? formatTime(audioRef.current.currentTime) : '0:00'}</span>
            <span>{audioRef.current ? formatTime(audioRef.current.duration) : '0:00'}</span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between px-2">
        <button onClick={handlePrev} className="text-white/40 hover:text-white transition-colors">
          <SkipBack className="w-6 h-6 fill-current" />
        </button>
        
        <button 
          onClick={() => setIsPlaying(!isPlaying)}
          className="w-16 h-16 rounded-full bg-neon-magenta flex items-center justify-center hover:scale-110 transition-transform neon-glow-magenta shadow-[0_0_20px_rgba(255,0,255,0.4)]"
          id="play-button"
        >
          {isPlaying ? (
            <Pause className="w-8 h-8 text-white fill-current" />
          ) : (
            <Play className="w-8 h-8 text-white fill-current ml-1" />
          )}
        </button>

        <button onClick={handleNext} className="text-white/40 hover:text-white transition-colors">
          <SkipForward className="w-6 h-6 fill-current" />
        </button>
      </div>
    </div>
  );
}

function formatTime(time: number) {
  if (isNaN(time)) return '0:00';
  const mins = Math.floor(time / 60);
  const secs = Math.floor(time % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}
