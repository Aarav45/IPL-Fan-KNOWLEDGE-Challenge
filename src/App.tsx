import { useState, useEffect } from 'react';
import { StartScreen } from './components/StartScreen';
import { TeamSelection } from './components/TeamSelection';
import { GameReel } from './components/GameReel';
import { ResultScreen } from './components/ResultScreen';
import { getGameQuestions, Question } from './data/questions';
import { audio } from './lib/audio';
import { Volume2, VolumeX, Sun, Moon } from 'lucide-react';

export type GameState = 'start' | 'team_selection' | 'playing' | 'result';

export default function App() {
  const [gameState, setGameState] = useState<GameState>('start');
  const [selectedTeam, setSelectedTeam] = useState<string | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [score, setScore] = useState(0);
  const [correctByDifficulty, setCorrectByDifficulty] = useState({ Easy: 0, Medium: 0, Hard: 0 });
  const [isMuted, setIsMuted] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handleStart = () => {
    audio.init(); // Initialize and start BGM on first interaction
    setGameState('team_selection');
  };

  const handleTeamSelect = (teamId: string) => {
    setSelectedTeam(teamId);
    setQuestions(getGameQuestions(teamId));
    setScore(0);
    setGameState('playing');
  };

  const handleGameEnd = (finalScore: number, finalCorrectByDiff: { Easy: number; Medium: number; Hard: number }) => {
    setScore(finalScore);
    setCorrectByDifficulty(finalCorrectByDiff);
    setGameState('result');
  };

  const handleRestart = () => {
    setGameState('team_selection');
    setSelectedTeam(null);
  };

  const toggleMute = () => {
    audio.toggleMute();
    setIsMuted(audio.isMuted);
  };

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-50 dark:bg-slate-950 sm:bg-slate-100 sm:dark:bg-slate-900 font-sans selection:bg-blue-500/30 transition-colors duration-500">
      <div className="w-full h-[100dvh] sm:h-[800px] sm:w-[400px] sm:rounded-[2.5rem] overflow-hidden relative bg-white/90 dark:bg-slate-950/90 backdrop-blur-2xl shadow-2xl shadow-slate-200/50 dark:shadow-black/50 sm:border-[8px] border-white/50 dark:border-slate-800/50 transition-colors duration-500">
        
        {/* Premium Global Background */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          {/* Animated Orbs */}
          <div className="absolute top-[-20%] left-[-10%] w-[70%] h-[50%] bg-blue-400/30 dark:bg-blue-600/20 blur-[100px] rounded-full mix-blend-multiply dark:mix-blend-screen animate-[pulse_8s_ease-in-out_infinite]" />
          <div className="absolute bottom-[-10%] right-[-20%] w-[80%] h-[60%] bg-indigo-400/20 dark:bg-indigo-600/20 blur-[120px] rounded-full mix-blend-multiply dark:mix-blend-screen animate-[pulse_10s_ease-in-out_infinite_reverse]" />
          <div className="absolute top-[40%] left-[20%] w-[50%] h-[40%] bg-purple-400/20 dark:bg-purple-600/10 blur-[80px] rounded-full mix-blend-multiply dark:mix-blend-screen animate-[pulse_12s_ease-in-out_infinite]" />
          
          {/* SVG Noise Overlay for Texture */}
          <div 
            className="absolute inset-0 opacity-[0.03] dark:opacity-[0.04] mix-blend-overlay"
            style={{ 
              backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' 
            }}
          />
        </div>

        {/* Controls */}
        <div className="absolute top-6 right-6 z-50 flex gap-2">
          <button 
            onClick={toggleTheme}
            className="p-3 rounded-full bg-white/50 dark:bg-black/40 backdrop-blur-md text-slate-700 dark:text-white hover:bg-white/80 dark:hover:bg-black/60 transition-all shadow-sm border border-black/5 dark:border-white/10"
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button 
            onClick={toggleMute}
            className="p-3 rounded-full bg-white/50 dark:bg-black/40 backdrop-blur-md text-slate-700 dark:text-white hover:bg-white/80 dark:hover:bg-black/60 transition-all shadow-sm border border-black/5 dark:border-white/10"
          >
            {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
          </button>
        </div>

        {/* Screens Container - z-10 to sit above background */}
        <div className="relative z-10 w-full h-full">
          {gameState === 'start' && <StartScreen onStart={handleStart} />}
          {gameState === 'team_selection' && <TeamSelection onSelectTeam={handleTeamSelect} />}
          {gameState === 'playing' && <GameReel questions={questions} onEnd={handleGameEnd} />}
          {gameState === 'result' && selectedTeam && (
            <ResultScreen 
              score={score} 
              total={questions.length} 
              teamId={selectedTeam} 
              onRestart={handleRestart}
              correctByDifficulty={correctByDifficulty}
              questions={questions}
            />
          )}
        </div>
      </div>
    </div>
  );
}
