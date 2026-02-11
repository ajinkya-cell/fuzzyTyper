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
    <div className="fixed inset-0 bg-black/70 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <div className="glass-panel w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl p-8 md:p-10 shadow-2xl animate-in fade-in zoom-in duration-300 font-sans">
        <h2 className="font-display text-4xl md:text-5xl font-bold text-center text-[var(--foreground)] mb-10 tracking-tight">
          Test Complete!
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-10">
          <div className="glass-panel p-6 rounded-2xl text-center flex flex-col items-center justify-center transition-all hover:scale-105 duration-300">
            <p className="text-sm font-medium text-[var(--muted)] mb-1">WPM</p>
            <p className="font-display text-4xl md:text-5xl font-bold text-[var(--foreground)]">{wpm}</p>
          </div>

          <div className="glass-panel p-6 rounded-2xl text-center flex flex-col items-center justify-center transition-all hover:scale-105 duration-300">
            <p className="text-sm font-medium text-[var(--muted)] mb-1">Accuracy</p>
            <p className="font-display text-4xl md:text-5xl font-bold text-[var(--foreground)]">{accuracy}%</p>
          </div>

          <div className="glass-panel p-6 rounded-2xl text-center flex flex-col items-center justify-center transition-all hover:scale-105 duration-300">
            <p className="text-sm font-medium text-[var(--muted)] mb-1">Correct</p>
            <p className="font-display text-4xl md:text-5xl font-bold text-[var(--success)]">{correctChars}</p>
          </div>

          <div className="glass-panel p-6 rounded-2xl text-center flex flex-col items-center justify-center transition-all hover:scale-105 duration-300">
            <p className="text-sm font-medium text-[var(--muted)] mb-1">Incorrect</p>
            <p className="font-display text-4xl md:text-5xl font-bold text-[var(--error)]">{incorrectChars}</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-10">
          <div className="bg-[var(--surface)]/50 border border-[var(--border)] rounded-2xl p-6">
            <h3 className="font-display text-xl font-bold text-[var(--foreground)] mb-6">Speed & Accuracy</h3>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={timeAnalysis}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" opacity={0.5} />
                <XAxis dataKey="time" stroke="var(--muted)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--muted)" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--surface-elevated)',
                    border: '1px solid var(--border)',
                    borderRadius: '12px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }}
                  itemStyle={{ fontSize: '14px', fontWeight: 600 }}
                  labelStyle={{ color: 'var(--muted)', marginBottom: '4px' }}
                />
                <Legend iconType="circle" />
                <Line type="monotone" dataKey="wpm" stroke="var(--accent)" strokeWidth={3} name="WPM" dot={false} activeDot={{ r: 6, strokeWidth: 0 }} />
                <Line type="monotone" dataKey="accuracy" stroke="var(--success)" strokeWidth={3} name="Accuracy %" dot={false} activeDot={{ r: 6, strokeWidth: 0 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-[var(--surface)]/50 border border-[var(--border)] rounded-2xl p-6">
            <h3 className="font-display text-xl font-bold text-[var(--foreground)] mb-6">Error Distribution</h3>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={errorHeatmap}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" opacity={0.5} vertical={false} />
                <XAxis dataKey="key" stroke="var(--muted)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--muted)" fontSize={12} tickLine={false} axisLine={false} allowDecimals={false} />
                <Tooltip
                  cursor={{ fill: 'var(--surface)' }}
                  contentStyle={{
                    backgroundColor: 'var(--surface-elevated)',
                    border: '1px solid var(--border)',
                    borderRadius: '12px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }}
                  itemStyle={{ fontSize: '14px', fontWeight: 600, color: 'var(--error)' }}
                  labelStyle={{ color: 'var(--muted)', marginBottom: '4px' }}
                />
                <Bar dataKey="count" fill="var(--error)" name="Errors" radius={[4, 4, 4, 4]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="text-center">
          <button
            onClick={onRestart}
            className="btn-interactive bg-[var(--accent)] text-white px-10 py-4 rounded-2xl text-lg font-bold shadow-lg shadow-[var(--accent)]/20 hover:shadow-[var(--accent)]/40 hover:bg-[var(--accent-hover)]"
          >
            Try Again
          </button>
        </div>
      </div>
    </div>
  );
}
