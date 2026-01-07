
export interface Question {
  id: string;
  questionText: string;
  markingScheme: string;
}

export interface GradingResult {
  score: number; // 0-10
  feedback: string;
  isPassed: boolean;
}

export enum AppState {
  UPLOAD = 'UPLOAD',
  ANALYZING = 'ANALYZING',
  SESSION = 'SESSION',
  COMPLETE = 'COMPLETE'
}
