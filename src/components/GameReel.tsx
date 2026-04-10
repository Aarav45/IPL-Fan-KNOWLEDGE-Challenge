import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, Zap, Flame, CheckCircle2, XCircle } from 'lucide-react';
import { Question } from '../data/questions';
import { audio } from '../lib/audio';

interface Props {
  questions: Question[];
  onEnd: (score: number, correctByDifficulty: { Easy: number; Medium: number; Hard: number }) => void;
}

const TIME_LIMIT = 8;

export function GameReel({ questions, onEnd }: Props) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(TIME_LIMIT);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [correctByDifficulty, setCorrectByDifficulty] = useState({ Easy: 0, Medium: 0, Hard: 0 });
  const [isTransitioning, setIsTransitioning] = useState(false);
  
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const currentQuestion = questions[currentIndex];

  useEffect(() => {
    if (isTransitioning || !currentQuestion) return;

    setTimeLeft(TIME_LIMIT);
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          handleTimeOut();
          return 0;
        }
        if (prev <= 4) {
          audio.playTick();
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [currentIndex, isTransitioning, currentQuestion]);

  if (!currentQuestion) {
    return null;
  }

  const handleTimeOut = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    audio.playWrong();
    setSelectedOption('TIMEOUT');
    setTimeout(() => goToNext(score, correctByDifficulty), 2000);
  };

  const handleOptionClick = (option: string) => {
    if (selectedOption || isTransitioning) return;
    
    if (timerRef.current) clearInterval(timerRef.current);
    setSelectedOption(option);

    const isCorrect = option === currentQuestion.answer;
    let newScore = score;
    let newCorrectByDiff = { ...correctByDifficulty };
    
    if (isCorrect) {
      audio.playCorrect();
      newScore = score + 1;
      setScore(newScore);
      newCorrectByDiff[currentQuestion.difficulty as keyof typeof newCorrectByDiff] += 1;
      setCorrectByDifficulty(newCorrectByDiff);
    } else {
      audio.playWrong();
    }

    setTimeout(() => goToNext(newScore, newCorrectByDiff), 2000);
  };

  const goToNext = (currentScore: number, currentCorrectByDiff: { Easy: number; Medium: number; Hard: number }) => {
    setIsTransitioning(true);
    setTimeout(() => {
      if (currentIndex < questions.length - 1) {
        setCurrentIndex(c => c + 1);
        setSelectedOption(null);
        setIsTransitioning(false);
      } else {
        onEnd(currentScore, currentCorrectByDiff);
      }
    }, 500); // Wait for swipe animation
  };

  const getDifficultyComment = (difficulty: string) => {
    switch(difficulty) {
      case 'Easy': return 'Warm up! 🔥';
      case 'Medium': return 'Getting trickier! 🤔';
      case 'Hard': return 'Expert level! 🤯';
      default: return '';
    }
  };

  const getDifficultyStyles = (difficulty: string) => {
    switch(difficulty) {
      case 'Easy': 
        return { color: 'text-green-400', bg: 'bg-green-500/20', border: 'border-green-500/30', icon: <ShieldCheck size={14} /> };
      case 'Medium': 
        return { color: 'text-yellow-400', bg: 'bg-yellow-500/20', border: 'border-yellow-500/30', icon: <Zap size={14} /> };
      case 'Hard': 
        return { color: 'text-red-400', bg: 'bg-red-500/20', border: 'border-red-500/30', icon: <Flame size={14} /> };
      default: 
        return { color: 'text-blue-400', bg: 'bg-blue-500/20', border: 'border-blue-500/30', icon: <ShieldCheck size={14} /> };
    }
  };

  const diffStyle = getDifficultyStyles(currentQuestion.difficulty);

  return (
    <div className="w-full h-full relative bg-transparent overflow-hidden">
      <AnimatePresence mode="popLayout">
        <motion.div
          key={currentIndex}
          initial={{ y: '100%', opacity: 0.5 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '-100%', opacity: 0.5 }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="absolute inset-0 flex flex-col p-6 pb-12"
        >
          {/* Top Bar */}
          <div className="flex justify-between items-center mt-12 mb-8">
            <div className="bg-black/5 dark:bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-sm font-medium text-slate-700 dark:text-white/80">
              {currentIndex + 1} / {questions.length}
            </div>
            <div className="bg-black/5 dark:bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-sm font-medium text-slate-700 dark:text-white/80 flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${timeLeft <= 3 ? 'bg-red-500 animate-pulse' : 'bg-green-500'}`} />
              00:0{timeLeft}
            </div>
          </div>

          {/* Question Area */}
          <div className="flex-1 flex flex-col justify-center">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="mb-4"
            >
              <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg ${diffStyle.bg} ${diffStyle.color} text-xs font-bold uppercase tracking-wider mb-4 border ${diffStyle.border}`}>
                {diffStyle.icon}
                {currentQuestion.difficulty} • {currentQuestion.team}
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 dark:text-white leading-tight">
                {currentQuestion.question}
              </h2>
              <p className="text-slate-500 dark:text-slate-400 mt-3 text-sm font-medium">
                {getDifficultyComment(currentQuestion.difficulty)}
              </p>
            </motion.div>
          </div>

          {/* Options Area */}
          <div className="flex flex-col gap-3 mt-auto">
            {currentQuestion.options.map((option, i) => {
              const isSelected = selectedOption === option;
              const isCorrectAnswer = option === currentQuestion.answer;
              const showCorrect = selectedOption && isCorrectAnswer;
              const showWrong = isSelected && !isCorrectAnswer && selectedOption !== 'TIMEOUT';

              let btnClass = "bg-white/50 dark:bg-white/5 backdrop-blur-sm border-slate-200/50 dark:border-white/10 text-slate-900 dark:text-white hover:bg-white/80 dark:hover:bg-white/10 hover:border-slate-300 dark:hover:border-white/20 shadow-sm";
              if (showCorrect) {
                btnClass = "bg-green-500 border-green-400 text-white shadow-[0_0_20px_rgba(34,197,94,0.4)]";
              } else if (showWrong) {
                btnClass = "bg-red-500 border-red-400 text-white shadow-[0_0_20px_rgba(239,68,68,0.4)]";
              } else if (selectedOption && !isCorrectAnswer) {
                btnClass = "bg-slate-100/50 dark:bg-white/5 border-slate-200/30 dark:border-white/5 text-slate-400 dark:text-white/30 shadow-none"; // dim others
              }

              return (
                <motion.button
                  key={option}
                  initial={{ x: 50, opacity: 0 }}
                  animate={
                    showWrong ? { x: [-10, 10, -10, 10, 0], opacity: 1, transition: { duration: 0.4 } } :
                    showCorrect ? { scale: [1, 1.02, 1], opacity: 1, transition: { duration: 0.3 } } :
                    { x: 0, opacity: 1, transition: { delay: 0.3 + i * 0.1 } }
                  }
                  whileTap={!selectedOption ? { scale: 0.97 } : {}}
                  onClick={() => handleOptionClick(option)}
                  disabled={!!selectedOption}
                  className={`w-full text-left px-6 py-5 rounded-2xl border-2 font-semibold text-lg transition-all duration-300 flex items-center justify-between ${btnClass}`}
                >
                  <span>{option}</span>
                  {showCorrect && (
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring" }}>
                      <CheckCircle2 className="text-white" size={24} />
                    </motion.div>
                  )}
                  {showWrong && (
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring" }}>
                      <XCircle className="text-white" size={24} />
                    </motion.div>
                  )}
                </motion.button>
              );
            })}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
