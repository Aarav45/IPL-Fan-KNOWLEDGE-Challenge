import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';
import { TEAMS } from '../data/questions';

interface Props {
  onSelectTeam: (teamId: string) => void;
}

export function TeamSelection({ onSelectTeam }: Props) {
  return (
    <div className="w-full h-full flex flex-col bg-transparent p-6 overflow-y-auto">
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="mt-12 mb-8 text-center"
      >
        <h2 className="text-4xl font-display font-black text-slate-900 dark:text-white mb-2 tracking-tight">Choose Your Team</h2>
        <p className="text-slate-600 dark:text-slate-400 font-medium">Prove you are the ultimate fan!</p>
      </motion.div>

      <div className="flex flex-col gap-4 pb-12">
        {TEAMS.map((team, index) => (
          <motion.button
            key={team.id}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: index * 0.05, type: 'spring', stiffness: 400, damping: 17 }}
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => onSelectTeam(team.id)}
            className="relative w-full p-4 rounded-2xl text-left text-slate-900 dark:text-white shadow-md hover:shadow-xl hover:shadow-black/5 dark:hover:shadow-white/5 bg-white/50 dark:bg-white/5 backdrop-blur-sm border border-slate-200/50 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20 transition-all duration-300 flex items-center gap-4 overflow-hidden group"
          >
            {/* Shimmer Sweep Effect */}
            <div className="absolute inset-0 -translate-x-[150%] group-hover:translate-x-[150%] bg-gradient-to-r from-transparent via-black/10 dark:via-white/10 to-transparent skew-x-12 transition-transform duration-1000 ease-in-out pointer-events-none z-20" />
            
            {/* Ambient Color Splash Background */}
            <div className={`absolute inset-0 opacity-5 dark:opacity-20 bg-gradient-to-r ${team.color} group-hover:opacity-15 dark:group-hover:opacity-40 transition-opacity duration-300`} />
            
            {/* Team "Logo" Badge */}
            <div className={`relative w-14 h-14 sm:w-16 sm:h-16 shrink-0 rounded-full flex items-center justify-center text-xl sm:text-2xl font-black text-white shadow-md bg-gradient-to-br ${team.color} border-2 border-white/40 dark:border-white/20 group-hover:scale-110 group-hover:shadow-[0_0_15px_rgba(0,0,0,0.1)] dark:group-hover:shadow-[0_0_15px_rgba(255,255,255,0.3)] transition-all duration-300 z-10 overflow-hidden`}>
              <img 
                src={`https://image.pollinations.ai/prompt/${encodeURIComponent(`Modern sports logo for cricket team ${team.name}, IPL theme, vector art, high quality`)}?width=150&height=150&nologo=true`} 
                alt={`${team.name} logo`}
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-60 group-hover:opacity-90 transition-opacity duration-300"
              />
              <span className="relative z-10" style={{ textShadow: '0 2px 6px rgba(0,0,0,0.8)' }}>
                {team.id}
              </span>
            </div>

            {/* Team Name */}
            <div className="z-10 flex-1">
              <h3 className="text-xl font-display font-bold leading-tight group-hover:text-black dark:group-hover:text-white transition-colors duration-300">{team.name}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold tracking-wider uppercase mt-0.5 group-hover:text-slate-700 dark:group-hover:text-slate-300 transition-colors duration-300">Select Team</p>
            </div>
            
            {/* Chevron */}
            <div className="z-10 w-8 h-8 shrink-0 rounded-full bg-black/5 dark:bg-white/10 flex items-center justify-center group-hover:bg-black/10 dark:group-hover:bg-white/30 group-hover:translate-x-1 transition-all duration-300">
              <ChevronRight size={18} className="text-slate-600 dark:text-white/80 group-hover:text-slate-900 dark:group-hover:text-white" />
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
