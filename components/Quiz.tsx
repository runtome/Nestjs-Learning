'use client';

import { useState } from 'react';
import type { QuizQuestion } from '@/lib/types';
import { Button } from '@/components/ui/button';

interface QuizProps {
  questions: QuizQuestion[];
  lessonSlug: string;
  onComplete: (score: number) => void;
}

export function Quiz({ questions, lessonSlug, onComplete }: QuizProps) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const allAnswered = Object.keys(answers).length === questions.length;

  function handleSelect(qIdx: number, optIdx: number) {
    if (submitted) return;
    setAnswers(prev => ({ ...prev, [qIdx]: optIdx }));
  }

  function handleSubmit() {
    const s = questions.reduce(
      (acc, q, i) => acc + (answers[i] === q.correct ? 1 : 0),
      0
    );
    setScore(s);
    setSubmitted(true);
    onComplete(s);
  }

  function handleRetry() {
    setAnswers({});
    setSubmitted(false);
    setScore(0);
  }

  const passed = score >= 3;

  return (
    <div className="mt-10 border-t border-slate-200 pt-8">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-slate-900">Knowledge Check</h3>
        {submitted && (
          <span className={`text-sm font-semibold px-3 py-1 rounded-full ${passed ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
            {score}/{questions.length} {passed ? '— Passed!' : '— Try again'}
          </span>
        )}
      </div>

      <div className="space-y-6">
        {questions.map((q, qi) => {
          const chosen = answers[qi];
          const isCorrect = submitted && chosen === q.correct;
          const isWrong = submitted && chosen !== undefined && chosen !== q.correct;

          return (
            <div key={qi} className="rounded-xl border border-slate-200 p-5 bg-white">
              <p className="font-medium text-slate-800 mb-3">
                <span className="text-slate-400 mr-2">{qi + 1}.</span>
                {q.question}
              </p>
              <div className="space-y-2">
                {q.options.map((opt, oi) => {
                  let cls = 'flex items-center gap-3 rounded-lg border px-4 py-2.5 text-sm cursor-pointer transition-colors ';
                  if (!submitted) {
                    cls += chosen === oi
                      ? 'border-red-500 bg-red-50 text-red-700'
                      : 'border-slate-200 hover:border-slate-400 hover:bg-slate-50 text-slate-700';
                  } else if (oi === q.correct) {
                    cls += 'border-green-500 bg-green-50 text-green-800 font-medium';
                  } else if (oi === chosen) {
                    cls += 'border-red-400 bg-red-50 text-red-700';
                  } else {
                    cls += 'border-slate-100 text-slate-400 cursor-default';
                  }
                  return (
                    <button
                      key={oi}
                      className={cls}
                      onClick={() => handleSelect(qi, oi)}
                    >
                      <span className="shrink-0 w-5 h-5 rounded-full border-2 border-current flex items-center justify-center text-xs font-bold">
                        {String.fromCharCode(65 + oi)}
                      </span>
                      {opt}
                    </button>
                  );
                })}
              </div>
              {submitted && (
                <p className="mt-3 text-xs text-slate-500 bg-slate-50 rounded-lg p-3">
                  <span className={`font-semibold ${isCorrect ? 'text-green-600' : 'text-red-600'}`}>
                    {isCorrect ? '✓ Correct! ' : '✗ Incorrect. '}
                  </span>
                  {q.explanation}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {!submitted ? (
        <Button
          className="mt-6 bg-[#E0234E] hover:bg-[#c01e43] text-white"
          disabled={!allAnswered}
          onClick={handleSubmit}
        >
          Submit Answers
        </Button>
      ) : (
        <div className="mt-6 flex gap-3">
          <Button variant="outline" onClick={handleRetry}>
            Retry Quiz
          </Button>
          {!passed && (
            <p className="self-center text-sm text-slate-500">Score 3/4 or higher to mark lesson complete.</p>
          )}
        </div>
      )}
    </div>
  );
}
