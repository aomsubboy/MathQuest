export type GameMode = 'addition' | 'subtraction' | 'multiplication' | 'division';

export interface Question {
  id: string;
  num1: number;
  num2: number;
  operator: string;
  answer: number;
  options: number[];
}

export interface GameState {
  score: number;
  streak: number;
  level: number;
  currentQuestion: Question | null;
  isGameOver: boolean;
  history: {
    question: string;
    userAnswer: number;
    correctAnswer: number;
    isCorrect: boolean;
  }[];
}
