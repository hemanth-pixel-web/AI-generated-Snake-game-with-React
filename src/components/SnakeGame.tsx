import { useEffect, useState, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, RotateCcw, Play } from 'lucide-react';
import { Direction, Point } from '../types';

const GRID_SIZE = 20;
const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION: Direction = 'UP';
const INITIAL_SPEED = 150;

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Direction>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [speed, setSpeed] = useState(INITIAL_SPEED);

  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      if (!currentSnake.some(p => p.x === newFood.x && p.y === newFood.y)) break;
    }
    setFood(newFood);
  }, []);

  const moveSnake = useCallback(() => {
    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = { ...head };

      switch (direction) {
        case 'UP': newHead.y -= 1; break;
        case 'DOWN': newHead.y += 1; break;
        case 'LEFT': newHead.x -= 1; break;
        case 'RIGHT': newHead.x += 1; break;
      }

      // Border collision
      if (
        newHead.x < 0 || newHead.x >= GRID_SIZE ||
        newHead.y < 0 || newHead.y >= GRID_SIZE
      ) {
        setIsGameOver(true);
        return prevSnake;
      }

      // Self collision
      if (prevSnake.some(p => p.x === newHead.x && p.y === newHead.y)) {
        setIsGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Food collision
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => s + 10);
        setSpeed(prev => Math.max(70, prev - 2));
        generateFood(newSnake);
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, generateFood]);

  useEffect(() => {
    if (!isPaused && !isGameOver) {
      gameLoopRef.current = setInterval(moveSnake, speed);
    } else {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    }
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [isPaused, isGameOver, moveSnake, speed]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction !== 'DOWN') setDirection('UP'); break;
        case 'ArrowDown': if (direction !== 'UP') setDirection('DOWN'); break;
        case 'ArrowLeft': if (direction !== 'RIGHT') setDirection('LEFT'); break;
        case 'ArrowRight': if (direction !== 'LEFT') setDirection('RIGHT'); break;
        case ' ': setIsPaused(p => !p); break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setSpeed(INITIAL_SPEED);
    setIsGameOver(false);
    setIsPaused(false);
    generateFood(INITIAL_SNAKE);
  };

  useEffect(() => {
    if (score > highScore) setHighScore(score);
  }, [score, highScore]);

  return (
    <div className="flex flex-col items-center gap-6 p-8">
      {/* HUD */}
      <div className="flex justify-between w-full max-w-[400px] mb-2 font-mono">
        <div className="flex items-center gap-2">
          <Trophy className="w-5 h-5 text-neon-yellow" />
          <span className="text-xl text-neon-cyan">SCORE: {score.toString().padStart(4, '0')}</span>
        </div>
        <div className="text-xl text-neon-magenta/60">BEST: {highScore.toString().padStart(4, '0')}</div>
      </div>

      {/* Grid Container */}
      <div className="relative p-1 bg-deep-obsidian neon-border-cyan rounded-lg">
        <div 
          className="grid gap-[1px] bg-white/5" 
          style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, 20px)` }}
          id="snake-grid"
        >
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
            const x = i % GRID_SIZE;
            const y = Math.floor(i / GRID_SIZE);
            const isSnake = snake.some(p => p.x === x && p.y === y);
            const isHead = snake[0].x === x && snake[0].y === y;
            const isFood = food.x === x && food.y === y;

            return (
              <div 
                key={i} 
                className={`w-5 h-5 transition-all duration-200 ${
                  isSnake ? 
                    isHead ? 'bg-neon-cyan neon-glow-cyan z-10' : 'bg-neon-cyan/40' 
                    : isFood ? 'bg-neon-magenta shadow-[0_0_10px_rgba(255,0,255,0.8)] animate-pulse rounded-full'
                    : 'bg-transparent'
                }`}
              />
            );
          })}
        </div>

        {/* Overlay States */}
        <AnimatePresence>
          {(isPaused || isGameOver) && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-deep-obsidian/80 backdrop-blur-sm rounded-lg"
            >
              {isGameOver ? (
                <div className="text-center">
                  <h2 className="text-4xl font-display font-bold text-neon-magenta mb-4 animate-bounce">GLITCH DETECTED</h2>
                  <p className="text-white/60 mb-6 font-mono">SYSTEM REBOOT REQUIRED</p>
                  <button 
                    onClick={resetGame}
                    className="flex items-center gap-2 px-6 py-3 bg-neon-magenta text-white font-bold rounded-full hover:scale-105 transition-transform"
                  >
                    <RotateCcw className="w-5 h-5" /> REBOOT
                  </button>
                </div>
              ) : (
                <div className="text-center">
                  <h2 className="text-4xl font-display font-bold text-neon-cyan mb-8">PAUSED</h2>
                  <button 
                    onClick={() => setIsPaused(false)}
                    className="flex items-center gap-2 px-8 py-4 bg-neon-cyan text-deep-obsidian font-bold rounded-full hover:scale-105 transition-transform"
                  >
                    <Play className="w-5 h-5 fill-current" /> RESUME
                  </button>
                  <p className="mt-4 text-xs text-white/40 font-mono italic">PRESS [SPACE] TO TOGGLE</p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Controls Legend */}
      <div className="flex gap-4 text-[10px] font-mono text-white/40 tracking-widest uppercase">
        <span className="px-2 py-1 border border-white/20 rounded">Arrows to Move</span>
        <span className="px-2 py-1 border border-white/20 rounded">Space to Pause</span>
      </div>
    </div>
  );
}
