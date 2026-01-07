
import React from 'react';
import { Question, GradingResult } from '../types';

interface QuestionCardProps {
  question: Question;
  currentIndex: number;
  total: number;
  answer: string;
  setAnswer: (val: string) => void;
  onSubmit: () => void;
  onNext: () => void;
  result: GradingResult | null;
  isProcessing: boolean;
  isRetrying: boolean;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  currentIndex,
  total,
  answer,
  setAnswer,
  onSubmit,
  onNext,
  result,
  isProcessing,
  isRetrying
}) => {
  return (
    <div className="w-full max-w-2xl mx-auto space-y-6 animate-in fade-in slide-in-from-right-8 duration-500">
      <div className="flex justify-between items-end">
        <div>
          <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full uppercase tracking-wider">
            Question {currentIndex + 1} of {total}
          </span>
          <h3 className="text-2xl font-bold text-slate-800 mt-2">Study Session</h3>
        </div>
        <div className="w-32 h-2 bg-slate-200 rounded-full overflow-hidden">
          <div 
            className="h-full bg-blue-500 transition-all duration-500" 
            style={{ width: `${((currentIndex + 1) / total) * 100}%` }}
          />
        </div>
      </div>

      <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200 space-y-6">
        <div className="space-y-4">
          <label className="text-sm font-semibold text-slate-400 uppercase tracking-widest">Question</label>
          <p className="text-xl text-slate-700 leading-relaxed font-medium">
            {question.questionText}
          </p>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-400 uppercase tracking-widest">Your Answer</label>
          <textarea
            className="w-full h-40 p-4 rounded-2xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none text-slate-700"
            placeholder="Type your answer here based on the document..."
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            disabled={!!result || isProcessing}
          />
        </div>

        {result && (
          <div className={`p-6 rounded-2xl animate-in zoom-in-95 duration-300 ${result.isPassed ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
            <div className="flex items-center justify-between mb-2">
              <span className={`text-lg font-bold ${result.isPassed ? 'text-green-700' : 'text-red-700'}`}>
                {result.isPassed ? 'Passed' : 'Try Again'}
              </span>
              <span className={`text-2xl font-black ${result.isPassed ? 'text-green-800' : 'text-red-800'}`}>
                {result.score}/10
              </span>
            </div>
            <p className={`text-sm ${result.isPassed ? 'text-green-600' : 'text-red-600'}`}>
              {result.feedback}
            </p>
          </div>
        )}

        <div className="pt-4">
          {!result ? (
            <button
              onClick={onSubmit}
              disabled={!answer.trim() || isProcessing}
              className="w-full py-4 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white font-bold rounded-2xl shadow-lg shadow-blue-200 transition-all flex items-center justify-center gap-2"
            >
              {isProcessing ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Marking Answer...
                </>
              ) : 'Submit Answer'}
            </button>
          ) : (
            <div className="flex flex-col gap-3">
              {!result.isPassed && (
                <button
                  onClick={onSubmit} // Basically re-submit
                  className="w-full py-4 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-2xl shadow-lg shadow-amber-200 transition-all"
                >
                  Retry Question
                </button>
              )}
              {result.isPassed && (
                <button
                  onClick={onNext}
                  className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl shadow-lg shadow-blue-200 transition-all flex items-center justify-center gap-2"
                >
                  Next Question
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
