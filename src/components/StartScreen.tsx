import { motion } from 'motion/react';
import { Play } from 'lucide-react';

interface Props {
  onStart: () => void;
}

export function StartScreen({ onStart }: Props) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-transparent p-8 text-center">
      <motion.div
        initial={{ scale: 0.8, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: 0.6, type: 'spring', bounce: 0.4 }}
        className="mb-12"
      >
        <div className="w-24 h-24 bg-gradient-to-tr from-yellow-400 to-orange-500 rounded-3xl mx-auto mb-8 flex items-center justify-center shadow-[0_0_40px_rgba(249,115,22,0.4)] rotate-12">
          <span className="text-5xl drop-shadow-lg">🏏</span>
        </div>
        <h1 className="text-5xl sm:text-6xl font-display font-black text-slate-900 dark:text-white tracking-tight mb-4 leading-[1.1]">
          IPL Fan<br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-orange-500 dark:from-yellow-400 dark:to-orange-400">
            Challenge
          </span>
        </h1>
        <p className="text-slate-600 dark:text-slate-300 text-lg font-medium">Swipe through the ultimate cricket reel.</p>
      </motion.div>

      <motion.button
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.95 }}
        onClick={onStart}
        className="flex items-center gap-3 bg-gradient-to-r from-slate-900 to-slate-800 dark:from-white dark:to-slate-200 text-white dark:text-slate-900 px-8 py-4 rounded-full font-bold text-xl shadow-xl shadow-slate-900/20 dark:shadow-white/10 border border-white/10 dark:border-black/10 transition-all"
      >
        <Play fill="currentColor" size={24} />
        Start Playing
      </motion.button>
    </div>
  );
}
