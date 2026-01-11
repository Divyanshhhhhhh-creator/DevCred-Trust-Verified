// components/JobVerifierForm.tsx
import React, { useState } from 'react';
import { Button, Card, Input, Tabs, Textarea } from './ui';

interface Props {
  onResult: (result: any) => void;
}

export default function JobVerifierForm({ onResult }: Props) {
  const [inputType, setInputType] = useState<'text' | 'url' | 'screenshot'>('text');
  const [inputValue, setInputValue] = useState('');
  const [ocrText, setOcrText] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    // TODO: Call Firebase function verifyOffer
    // For now, mock result
    setTimeout(() => {
      onResult({
        score: 87,
        verdict: 'Suspicious',
        reasons: ['Fee requested', 'Unknown domain', 'Urgency tone'],
        highlightedText: ['pay ₹500', 'starts immediately'],
        metadata: { domainAge: '2 weeks', linkedinPresence: false },
      });
      setLoading(false);
    }, 1200);
  }

  return (
    <Card className="mb-6">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Tabs value={inputType} onValueChange={v => setInputType(v as any)}>
          <Tabs.List>
            <Tabs.Trigger value="text">Text</Tabs.Trigger>
            <Tabs.Trigger value="url">URL</Tabs.Trigger>
            <Tabs.Trigger value="screenshot">Screenshot</Tabs.Trigger>
          </Tabs.List>
        </Tabs>
        {inputType === 'text' && (
          <Textarea
            value={inputValue}
            onChange={e => setInputValue(e.target.value)}
            placeholder="Paste job description text here"
            required
            className="w-full"
          />
        )}
        {inputType === 'url' && (
          <Input
            value={inputValue}
            onChange={e => setInputValue(e.target.value)}
            placeholder="Paste job offer URL"
            required
            className="w-full"
          />
        )}
        {inputType === 'screenshot' && (
          <Input
            type="file"
            accept="image/*"
            onChange={e => {
              // TODO: OCR logic here
              setOcrText('');
            }}
            className="w-full"
          />
        )}
        <Button type="submit" disabled={loading} className="w-full">
          {loading ? 'Verifying...' : 'Verify Job Offer'}
        </Button>
      </form>
    </Card>
  );
}
