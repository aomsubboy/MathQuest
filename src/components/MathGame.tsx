import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { CheckCircle2, XCircle, Trophy, RefreshCcw, ArrowLeft, Star } from 'lucide-react';
import { GameMode, Question, GameState } from '../types';

interface MathGameProps {
  mode: GameMode;
  onBack: () => void;
}

export default function MathGame({ mode, onBack }: MathGameProps) {
  const [gameState, setGameState] = useState<GameState>({
    score: 0,
    streak: 0,
    level: 1,
    currentQuestion: null,
    isGameOver: false,
    history: [],
  });

  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);

  const generateQuestion = useCallback((level: number): Question => {
    let num1, num2, operator, answer;
    const maxNum = 5 + level * 5;

    switch (mode) {
      case 'addition':
        num1 = Math.floor(Math.random() * maxNum) + 1;
        num2 = Math.floor(Math.random() * maxNum) + 1;
        operator = '+';
        answer = num1 + num2;
        break;
      case 'subtraction':
        num1 = Math.floor(Math.random() * maxNum) + 5;
        num2 = Math.floor(Math.random() * (num1 - 1)) + 1;
        operator = '-';
        answer = num1 - num2;
        break;
      case 'multiplication':
        num1 = Math.floor(Math.random() * Math.min(level + 2, 12)) + 1;
        num2 = Math.floor(Math.random() * 10) + 1;
        operator = '×';
        answer = num1 * num2;
        break;
      case 'division':
        num2 = Math.floor(Math.random() * Math.min(level + 2, 10)) + 1;
        answer = Math.floor(Math.random() * 10) + 1;
        num1 = num2 * answer;
        operator = '÷';
        break;
      default:
        num1 = 0; num2 = 0; operator = '+'; answer = 0;
    }

    const options = [answer];
    while (options.length < 4) {
      const offset = Math.floor(Math.random() * 10) - 5;
      const wrongAnswer = Math.max(0, answer + offset);
      if (!options.includes(wrongAnswer)) {
        options.push(wrongAnswer);
      }
    }

    return {
      id: Math.random().toString(36).substr(2, 9),
      num1,
      num2,
      operator,
      answer,
      options: options.sort(() => Math.random() - 0.5),
    };
  }, [mode]);

  useEffect(() => {
    if (!gameState.currentQuestion) {
      setGameState(prev => ({ ...prev, currentQuestion: generateQuestion(prev.level) }));
    }
  }, [gameState.currentQuestion, gameState.level, generateQuestion]);

  const handleAnswer = (userAnswer: number) => {
    if (selectedAnswer !== null || gameState.isGameOver) return;

    setSelectedAnswer(userAnswer);
    const isCorrect = userAnswer === gameState.currentQuestion?.answer;

    if (isCorrect) {
      setFeedback('correct');
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#4ade80', '#60a5fa', '#fbbf24', '#f472b6']
      });

      setGameState(prev => {
        const newStreak = prev.streak + 1;
        const newLevel = Math.floor(newStreak / 5) + 1;
        return {
          ...prev,
          score: prev.score + 10 * prev.level,
          streak: newStreak,
          level: newLevel,
          history: [
            {
              question: `${prev.currentQuestion?.num1} ${prev.currentQuestion?.operator} ${prev.currentQuestion?.num2}`,
              userAnswer,
              correctAnswer: prev.currentQuestion?.answer || 0,
              isCorrect: true,
            },
            ...prev.history,
          ],
        };
      });
    } else {
      setFeedback('incorrect');
      setGameState(prev => ({
        ...prev,
        streak: 0,
        history: [
          {
            question: `${prev.currentQuestion?.num1} ${prev.currentQuestion?.operator} ${prev.currentQuestion?.num2}`,
            userAnswer,
            correctAnswer: prev.currentQuestion?.answer || 0,
            isCorrect: false,
          },
          ...prev.history,
        ],
      }));
    }

    setTimeout(() => {
      setSelectedAnswer(null);
      setFeedback(null);
      setGameState(prev => ({ ...prev, currentQuestion: generateQuestion(prev.level) }));
    }, 1500);
  };

  const resetGame = () => {
    setGameState({
      score: 0,
      streak: 0,
      level: 1,
      currentQuestion: generateQuestion(1),
      isGameOver: false,
      history: [],
    });
    setSelectedAnswer(null);
    setFeedback(null);
  };

  if (!gameState.currentQuestion) return null;

  return (
    <div className="max-w-4xl mx-auto p-4">
      <div className="flex justify-between items-center mb-8">
        <button onClick={onBack} className="flex items-center gap-2 text-slate-600 hover:text-slate-900 font-bold">
          <ArrowLeft size={24} /> Back
        </button>
        <div className="flex gap-4 items-center">
          <div className="bg-white px-4 py-2 rounded-full shadow-md flex items-center gap-2">
            <Star className="text-yellow-400 fill-yellow-400" size={20} />
            <span className="font-bold text-lg">{gameState.score}</span>
          </div>
          <div className="bg-white px-4 py-2 rounded-full shadow-md flex items-center gap-2">
            <Trophy className="text-blue-400" size={20} />
            <span className="font-bold text-lg">Level {gameState.level}</span>
          </div>
        </div>
      </div>

      <motion.div
        key={gameState.currentQuestion.id}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="math-card text-center relative overflow-hidden"
      >
        <div className="mb-12">
          <h2 className="text-7xl md:text-9xl font-bold text-slate-800 flex justify-center items-center gap-4">
            <span>{gameState.currentQuestion.num1}</span>
            <span className="text-blue-500">{gameState.currentQuestion.operator}</span>
            <span>{gameState.currentQuestion.num2}</span>
            <span className="text-slate-400">=</span>
            <span className="text-slate-300">?</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-4 md:gap-8">
          {gameState.currentQuestion.options.map((option, index) => (
            <motion.button
              key={index}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleAnswer(option)}
              disabled={selectedAnswer !== null}
              className={`
                text-4xl md:text-6xl font-bold py-8 rounded-3xl transition-all duration-300 shadow-lg
                ${selectedAnswer === option 
                  ? (feedback === 'correct' ? 'bg-green-500 text-white' : 'bg-red-500 text-white')
                  : 'bg-white hover:bg-blue-50 text-slate-700 border-4 border-slate-100 hover:border-blue-300'
                }
              `}
            >
              {option}
            </motion.button>
          ))}
        </div>

        <AnimatePresence>
          {feedback && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              className="absolute inset-0 flex items-center justify-center bg-white/80 backdrop-blur-sm pointer-events-none"
            >
              {feedback === 'correct' ? (
                <div className="text-center">
                  <CheckCircle2 className="text-green-500 w-32 h-32 mx-auto mb-4" />
                  <p className="text-4xl font-bold text-green-600">Amazing!</p>
                </div>
              ) : (
                <div className="text-center">
                  <XCircle className="text-red-500 w-32 h-32 mx-auto mb-4" />
                  <p className="text-4xl font-bold text-red-600">Try Again!</p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <div className="mt-12">
        <h3 className="text-2xl font-bold text-slate-700 mb-4 flex items-center gap-2">
          <RefreshCcw size={24} /> Recent Answers
        </h3>
        <div className="flex gap-4 overflow-x-auto pb-4">
          {gameState.history.map((item, index) => (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              key={index}
              className={`
                flex-shrink-0 px-6 py-3 rounded-2xl font-bold text-lg shadow-sm
                ${item.isCorrect ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}
              `}
            >
              {item.question} = {item.userAnswer}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
