import { useEffect } from 'react';
import { motion, useMotionValue, useTransform, animate } from 'motion/react';
import { RotateCcw } from 'lucide-react';
import { TEAMS, Question } from '../data/questions';

interface Props {
  score: number;
  total: number;
  teamId: string;
  onRestart: () => void;
  correctByDifficulty: { Easy: number; Medium: number; Hard: number };
  questions: Question[];
}

export function ResultScreen({ score, total, teamId, onRestart, correctByDifficulty, questions }: Props) {
  const team = TEAMS.find(t => t.id === teamId);
  const teamName = team ? team.name : 'Your Team';

  const count = useMotionValue(0);
  const rounded = useTransform(count, Math.round);

  useEffect(() => {
    const animation = animate(count, score, { duration: 1.5, ease: "easeOut" });
    return animation.stop;
  }, [score, count]);

  let rankText = '';
  let rankEmoji = '';
  let message = '';
  let color = '';

  if (score === total) {
    rankText = `Ultimate ${teamId} Fan!`;
    rankEmoji = '🏆';
    message = `Flawless! You know everything about ${teamName}.`;
    color = 'from-yellow-400 to-orange-500';
  } else if (score >= total - 1) {
    rankText = `Super Fan!`;
    rankEmoji = '🏏';
    message = `Great job! You bleed ${teamId} colors.`;
    color = 'from-blue-400 to-indigo-500';
  } else if (score >= 2) {
    rankText = `Casual Supporter`;
    rankEmoji = '📊';
    message = `Not bad, but you need to watch more ${teamId} matches!`;
    color = 'from-purple-400 to-pink-500';
  } else {
    rankText = `Plastic Fan?`;
    rankEmoji = '🥄';
    message = `Time to brush up on your ${teamName} history!`;
    color = 'from-slate-400 to-gray-500';
  }

  const totalEasy = questions.filter(q => q.difficulty === 'Easy').length;
  const totalMedium = questions.filter(q => q.difficulty === 'Medium').length;
  const totalHard = questions.filter(q => q.difficulty === 'Hard').length;
  const percentage = Math.round((score / total) * 100) || 0;

  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-transparent p-8 text-center overflow-y-auto">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, type: 'spring' }}
        className="mb-8 w-full"
      >
        <h2 className="text-2xl text-slate-600 dark:text-slate-400 font-display font-bold mb-4 tracking-tight">{teamId} Fan Score</h2>
        
        <div className="relative w-48 h-48 mx-auto mb-8 flex items-center justify-center">
          {/* Particle Burst Effect */}
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center z-0">
            {[...Array(24)].map((_, i) => {
              const angle = (i * 15) * (Math.PI / 180);
              const distance = 90 + (i % 3) * 25;
              const x = Math.cos(angle) * distance;
              const y = Math.sin(angle) * distance;
              const delay = 0.2 + (i % 4) * 0.1;
              
              return (
                <motion.div
                  key={i}
                  className={`absolute w-1.5 h-1.5 rounded-full bg-gradient-to-r ${color}`}
                  initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
                  animate={{ x, y, scale: [0, 1.5, 0], opacity: [0, 1, 0] }}
                  transition={{ duration: 1.5, ease: "easeOut", delay }}
                />
              );
            })}
          </div>

          <svg className="w-full h-full transform -rotate-90 relative z-10" viewBox="0 0 100 100">
            <circle
              cx="50" cy="50" r="45"
              fill="none"
              stroke="currentColor"
              className="text-black/10 dark:text-white/10"
              strokeWidth="10"
            />
            <motion.circle
              cx="50" cy="50" r="45"
              fill="none"
              stroke="currentColor"
              strokeWidth="10"
              strokeLinecap="round"
              className={`text-transparent bg-clip-text bg-gradient-to-r ${color}`}
              style={{ stroke: 'url(#gradient)' }}
              initial={{ strokeDasharray: '0 300' }}
              animate={{ strokeDasharray: `${(score / total) * 283} 300` }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor={score >= 4 ? '#fbbf24' : score >= 2 ? '#a78bfa' : '#94a3b8'} />
                <stop offset="100%" stopColor={score >= 4 ? '#f97316' : score >= 2 ? '#ec4899' : '#64748b'} />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center flex-col z-10">
            <motion.span className="text-6xl font-display font-black text-slate-900 dark:text-white">{rounded}</motion.span>
            <span className="text-slate-500 dark:text-slate-400 text-xl font-medium">/ {total}</span>
          </div>
        </div>

        <h3 className="text-3xl font-display font-black mb-2 flex items-center justify-center gap-2">
          <span className={`text-transparent bg-clip-text bg-gradient-to-r ${color}`}>
            {rankText}
          </span>
          <span>{rankEmoji}</span>
        </h3>
        <p className="text-slate-600 dark:text-slate-300 text-lg mb-6 font-medium">{message}</p>

        {/* Detailed Stats */}
        <div className="w-full max-w-sm mx-auto bg-white/50 dark:bg-white/5 backdrop-blur-md rounded-3xl p-5 border border-slate-200/50 dark:border-white/10 shadow-xl shadow-slate-200/50 dark:shadow-black/20">
          <div className="flex justify-between items-center mb-5 pb-5 border-b border-slate-200 dark:border-white/10">
            <span className="text-slate-600 dark:text-slate-300 font-semibold">Accuracy</span>
            <span className={`font-display font-black text-2xl text-transparent bg-clip-text bg-gradient-to-r ${color}`}>{percentage}%</span>
          </div>
          
          <div className="grid grid-cols-3 gap-2">
            <div className="flex flex-col items-center p-2 rounded-xl bg-green-500/10 border border-green-500/20">
              <span className="text-[10px] text-green-600 dark:text-green-400 uppercase font-black tracking-wider mb-1">Easy</span>
              <span className="text-lg font-bold text-green-700 dark:text-green-300">{correctByDifficulty.Easy}/{totalEasy}</span>
            </div>
            <div className="flex flex-col items-center p-2 rounded-xl bg-yellow-500/10 border border-yellow-500/20">
              <span className="text-[10px] text-yellow-600 dark:text-yellow-400 uppercase font-black tracking-wider mb-1">Medium</span>
              <span className="text-lg font-bold text-yellow-700 dark:text-yellow-300">{correctByDifficulty.Medium}/{totalMedium}</span>
            </div>
            <div className="flex flex-col items-center p-2 rounded-xl bg-red-500/10 border border-red-500/20">
              <span className="text-[10px] text-red-600 dark:text-red-400 uppercase font-black tracking-wider mb-1">Hard</span>
              <span className="text-lg font-bold text-red-700 dark:text-red-300">{correctByDifficulty.Hard}/{totalHard}</span>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.button
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.95 }}
        onClick={onRestart}
        className="flex items-center gap-2 bg-gradient-to-r from-slate-900 to-slate-800 dark:from-white dark:to-slate-200 text-white dark:text-slate-900 px-8 py-4 rounded-full font-bold text-lg shadow-xl shadow-slate-900/20 dark:shadow-white/10 border border-white/10 dark:border-black/10 transition-all mt-4"
      >
        <RotateCcw size={20} />
        Play Again
      </motion.button>
    </div>
  );
}
