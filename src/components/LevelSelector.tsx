import { motion } from 'motion/react';
import { Plus, Minus, X, Divide, Star, Trophy, Sparkles, GraduationCap } from 'lucide-react';
import { GameMode } from '../types';

interface LevelSelectorProps {
  onSelect: (mode: GameMode) => void;
}

const modes = [
  {
    id: 'addition' as GameMode,
    title: 'Addition',
    icon: Plus,
    color: 'bg-blue-500',
    hoverColor: 'hover:bg-blue-600',
    borderColor: 'border-blue-200',
    description: 'Combine numbers together!',
    difficulty: 'Easy',
  },
  {
    id: 'subtraction' as GameMode,
    title: 'Subtraction',
    icon: Minus,
    color: 'bg-pink-500',
    hoverColor: 'hover:bg-pink-600',
    borderColor: 'border-pink-200',
    description: 'Take away numbers!',
    difficulty: 'Easy',
  },
  {
    id: 'multiplication' as GameMode,
    title: 'Multiplication',
    icon: X,
    color: 'bg-yellow-500',
    hoverColor: 'hover:bg-yellow-600',
    borderColor: 'border-yellow-200',
    description: 'Multiply numbers fast!',
    difficulty: 'Medium',
  },
  {
    id: 'division' as GameMode,
    title: 'Division',
    icon: Divide,
    color: 'bg-green-500',
    hoverColor: 'hover:bg-green-600',
    borderColor: 'border-green-200',
    description: 'Share numbers equally!',
    difficulty: 'Hard',
  },
];

export default function LevelSelector({ onSelect }: LevelSelectorProps) {
  return (
    <div className="max-w-6xl mx-auto p-4 py-12">
      <div className="text-center mb-16">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-block p-4 bg-yellow-100 rounded-full mb-6"
        >
          <GraduationCap className="text-yellow-600 w-12 h-12" />
        </motion.div>
        <motion.h1
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-5xl md:text-7xl font-bold text-slate-800 mb-4"
        >
          MathQuest <span className="text-blue-500">Adventure</span>
        </motion.h1>
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-xl md:text-2xl text-slate-600 font-medium max-w-2xl mx-auto"
        >
          Choose your mission and start learning math the fun way!
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {modes.map((mode, index) => (
          <motion.button
            key={mode.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.05, rotate: index % 2 === 0 ? 1 : -1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onSelect(mode.id)}
            className={`
              math-card flex flex-col items-center text-center group relative
              border-b-8 ${mode.borderColor} hover:border-yellow-400
            `}
          >
            <div className={`${mode.color} p-6 rounded-3xl mb-6 text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}>
              <mode.icon size={48} strokeWidth={3} />
            </div>
            <h3 className="text-3xl font-bold text-slate-800 mb-2">{mode.title}</h3>
            <p className="text-slate-500 font-medium mb-4">{mode.description}</p>
            <div className="flex items-center gap-1 bg-slate-100 px-3 py-1 rounded-full text-sm font-bold text-slate-600">
              <Sparkles size={14} className="text-yellow-500" />
              {mode.difficulty}
            </div>
          </motion.button>
        ))}
      </div>

      <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white p-8 rounded-3xl shadow-lg border-2 border-slate-100 flex items-center gap-6">
          <div className="bg-blue-100 p-4 rounded-2xl">
            <Star className="text-blue-500 w-8 h-8" />
          </div>
          <div>
            <h4 className="font-bold text-xl text-slate-800">Earn Stars</h4>
            <p className="text-slate-500">Get points for every correct answer!</p>
          </div>
        </div>
        <div className="bg-white p-8 rounded-3xl shadow-lg border-2 border-slate-100 flex items-center gap-6">
          <div className="bg-pink-100 p-4 rounded-2xl">
            <Trophy className="text-pink-500 w-8 h-8" />
          </div>
          <div>
            <h4 className="font-bold text-xl text-slate-800">Level Up</h4>
            <p className="text-slate-500">Unlock harder questions as you go!</p>
          </div>
        </div>
        <div className="bg-white p-8 rounded-3xl shadow-lg border-2 border-slate-100 flex items-center gap-6">
          <div className="bg-green-100 p-4 rounded-2xl">
            <Sparkles className="text-green-500 w-8 h-8" />
          </div>
          <div>
            <h4 className="font-bold text-xl text-slate-800">Win Rewards</h4>
            <p className="text-slate-500">Celebrate with confetti and fun!</p>
          </div>
        </div>
      </div>
    </div>
  );
}
