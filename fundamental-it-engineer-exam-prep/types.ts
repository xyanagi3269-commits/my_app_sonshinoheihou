
export interface StudyItem {
  topic: string;
  explanation: string;
  question: string;
  answer: string;
}

export type StudyPhase = 'learn' | 'quiz' | 'answer';
