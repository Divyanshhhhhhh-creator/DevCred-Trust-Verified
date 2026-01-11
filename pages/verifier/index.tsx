// pages/verifier/index.tsx
import React from 'react';
import JobVerifierForm from '../../components/JobVerifierForm';
import VerifierResultCard from '../../components/VerifierResultCard';

export default function VerifierPage() {
  const [result, setResult] = React.useState(null);

  return (
    <div className="max-w-2xl mx-auto py-8 px-4">
      <h1 className="text-2xl font-bold mb-4">Job Offer Verifier</h1>
      <JobVerifierForm onResult={setResult} />
      {result && <VerifierResultCard result={result} />}
    </div>
  );
}
