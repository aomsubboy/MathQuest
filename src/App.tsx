/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import LevelSelector from './components/LevelSelector';
import MathGame from './components/MathGame';
import { GameMode } from './types';

export default function App() {
  const [currentMode, setCurrentMode] = useState<GameMode | null>(null);

  return (
    <div className="min-h-screen font-sans selection:bg-yellow-200 selection:text-slate-900">
      <AnimatePresence mode="wait">
        {!currentMode ? (
          <motion.div
            key="selector"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            <LevelSelector onSelect={setCurrentMode} />
          </motion.div>
        ) : (
          <motion.div
            key="game"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4 }}
            className="py-12"
          >
            <MathGame 
              mode={currentMode} 
              onBack={() => setCurrentMode(null)} 
            />
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="py-12 text-center text-slate-400 font-medium">
        <p>© 2026 MathQuest Adventure • Made with ❤️ for Kids</p>
      </footer>
    </div>
  );
}
