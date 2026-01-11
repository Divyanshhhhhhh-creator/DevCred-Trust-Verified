// components/JobVerifierHistoryCard.tsx
import React from 'react';
import { Card, Badge } from './ui';

interface JobVerification {
  score: number;
  verdict: string;
  reasons: string[];
  highlightedText: string[];
  createdAt: any;
  metadata?: any;
}

interface Props {
  history: JobVerification[];
}

export default function JobVerifierHistoryCard({ history }: Props) {
  return (
    <Card className="mb-6">
      <div className="mb-2 flex items-center justify-between">
        <span className="font-semibold text-lg">Job Offer Safety History</span>
        <span className="text-xs text-gray-500">Recent verifications</span>
      </div>
      <div className="space-y-3">
        {history.length === 0 && <div className="text-sm text-gray-500">No job verifications yet.</div>}
        {history.map((item, i) => (
          <div key={i} className="p-3 rounded bg-gray-50 dark:bg-gray-800 flex flex-col md:flex-row md:items-center md:justify-between gap-2">
            <div className="flex-1">
              <span className="font-semibold mr-2">{item.verdict}</span>
              <span className="text-xs text-gray-500">Score: {item.score}</span>
              <div className="text-xs text-gray-400 mt-1">{item.reasons.join(', ')}</div>
              {item.highlightedText.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-1">
                  {item.highlightedText.map((t, j) => <Badge key={j}>{t}</Badge>)}
                </div>
              )}
            </div>
            <div className="text-xs text-gray-400 text-right min-w-[100px]">{item.createdAt && (typeof item.createdAt.toDate === 'function' ? item.createdAt.toDate().toLocaleString() : new Date(item.createdAt).toLocaleString())}</div>
          </div>
        ))}
      </div>
    </Card>
  );
}
