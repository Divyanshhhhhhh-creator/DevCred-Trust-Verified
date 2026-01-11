// components/VerifierResultCard.tsx
import React from 'react';
import { Card, Badge } from './ui';

interface Props {
  result: {
    score: number;
    verdict: string;
    reasons: string[];
    highlightedText: string[];
    metadata?: any;
  };
}

const verdictColor = {
  Safe: 'bg-green-100 text-green-800',
  Suspicious: 'bg-yellow-100 text-yellow-800',
  Scam: 'bg-red-100 text-red-800',
};

export default function VerifierResultCard({ result }: Props) {
  return (
    <Card className="mb-6">
      <div className="flex items-center justify-between mb-2">
        <span className={`px-3 py-1 rounded-full font-semibold text-sm ${verdictColor[result.verdict] || ''}`}>{result.verdict}</span>
        <span className="text-lg font-bold">Risk Score: {result.score}/100</span>
      </div>
      <div className="mb-2">
        <span className="font-semibold">Reasons:</span>
        <ul className="list-disc ml-6">
          {result.reasons.map((r, i) => <li key={i}>{r}</li>)}
        </ul>
      </div>
      {result.highlightedText?.length > 0 && (
        <div className="mb-2">
          <span className="font-semibold">Suspicious Phrases:</span>
          <div className="flex flex-wrap gap-2 mt-1">
            {result.highlightedText.map((t, i) => <Badge key={i}>{t}</Badge>)}
          </div>
        </div>
      )}
      {result.metadata && (
        <div className="text-xs text-gray-500 mt-2">
          <div>Domain Age: {result.metadata.domainAge}</div>
          <div>LinkedIn Presence: {result.metadata.linkedinPresence ? 'Yes' : 'No'}</div>
        </div>
      )}
    </Card>
  );
}
