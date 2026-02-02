'use client';

import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import { Error, TimeSample } from '@/lib/calculations';
import { generateErrorHeatmap } from '@/lib/calculations';

interface ResultsProps {
  wpm: number;
  accuracy: number;
  correctChars: number;
  incorrectChars: number;
  totalChars: number;
  timeTaken: number;
  errors: Error[];
  timeAnalysis: TimeSample[];
  onRestart: () => void;
}

export function Results({
  wpm,
  accuracy,
  correctChars,
  incorrectChars,
  totalChars,
  timeTaken,
  errors,
  timeAnalysis,
  onRestart
}: ResultsProps) {
  const errorHeatmap = generateErrorHeatmap(errors);

  return (
    <div className="fixed inset-0 bg-[var(--foreground)]/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-[var(--surface-elevated)] rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto p-8 md:p-10 border border-[var(--border)] font-sans">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-center text-[var(--foreground)] mb-8">
          Results
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-[var(--surface)] p-5 rounded-2xl text-center border border-[var(--border)]">
            <p className="text-xs font-semibold text-[var(--muted)] uppercase tracking-widest">WPM</p>
            <p className="font-display text-3xl font-bold text-[var(--foreground)] mt-1">{wpm}</p>
          </div>

          <div className="bg-[var(--surface)] p-5 rounded-2xl text-center border border-[var(--border)]">
            <p className="text-xs font-semibold text-[var(--muted)] uppercase tracking-widest">Accuracy</p>
            <p className="font-display text-3xl font-bold text-[var(--foreground)] mt-1">{accuracy}%</p>
          </div>

          <div className="bg-[var(--surface)] p-5 rounded-2xl text-center border border-[var(--border)]">
            <p className="text-xs font-semibold text-[var(--muted)] uppercase tracking-widest">Correct</p>
            <p className="font-display text-3xl font-bold text-[var(--success)] mt-1">{correctChars}</p>
          </div>

          <div className="bg-[var(--surface)] p-5 rounded-2xl text-center border border-[var(--border)]">
            <p className="text-xs font-semibold text-[var(--muted)] uppercase tracking-widest">Incorrect</p>
            <p className="font-display text-3xl font-bold text-[var(--error)] mt-1">{incorrectChars}</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-[var(--surface)] rounded-2xl p-5 border border-[var(--border)]">
            <h3 className="font-display text-xl font-semibold text-[var(--foreground)] mb-4">Time Analysis</h3>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={timeAnalysis}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="time" stroke="var(--muted)" fontSize={12} />
                <YAxis stroke="var(--muted)" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--surface-elevated)',
                    border: '1px solid var(--border)',
                    borderRadius: '12px'
                  }}
                  labelStyle={{ color: 'var(--foreground)' }}
                />
                <Legend />
                <Line type="monotone" dataKey="wpm" stroke="var(--accent)" strokeWidth={2} name="WPM" dot={{ fill: 'var(--accent)' }} />
                <Line type="monotone" dataKey="accuracy" stroke="var(--success)" strokeWidth={2} name="Accuracy %" dot={{ fill: 'var(--success)' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-[var(--surface)] rounded-2xl p-5 border border-[var(--border)]">
            <h3 className="font-display text-xl font-semibold text-[var(--foreground)] mb-4">Error Heatmap</h3>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={errorHeatmap}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="key" stroke="var(--muted)" fontSize={12} />
                <YAxis stroke="var(--muted)" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--surface-elevated)',
                    border: '1px solid var(--border)',
                    borderRadius: '12px'
                  }}
                />
                <Bar dataKey="count" fill="var(--error)" name="Errors" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="text-center">
          <button
            onClick={onRestart}
            className="bg-[var(--accent)] text-white px-8 py-4 rounded-2xl font-semibold hover:bg-[var(--accent-hover)] transition-colors shadow-md hover:shadow-lg"
          >
            Try Again
          </button>
        </div>
      </div>
    </div>
  );
}
