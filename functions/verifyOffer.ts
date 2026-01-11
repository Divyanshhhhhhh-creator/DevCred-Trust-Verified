// Cloud Function: verifyOffer.ts
// Pipeline for Job Offer Verifier (input normalization, trust signals, LLM, ML, fusion)
import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';
import { fetchTrustSignals } from './fetchTrustSignals';
import { runMLClassifier } from './mlClassifier';
import { analyzeWithGemini } from '../lib/geminiClient';
import { maskPII, fuseScores } from '../lib/utils';

admin.initializeApp();

export const verifyOffer = functions.https.onCall(async (data, context) => {
  // 1. Auth check
  if (!context.auth) throw new functions.https.HttpsError('unauthenticated', 'User must be authenticated');
  const uid = context.auth.uid;

  // 2. Input normalization
  const { inputType, inputValue, ocrText } = data;
  let normalizedText = '';
  if (inputType === 'text') normalizedText = inputValue;
  else if (inputType === 'url') {
    // Fetch page text (implement client-side, fallback here if needed)
    normalizedText = inputValue;
  } else if (inputType === 'screenshot') {
    normalizedText = ocrText || '';
  } else {
    throw new functions.https.HttpsError('invalid-argument', 'Invalid inputType');
  }
  if (!normalizedText) throw new functions.https.HttpsError('invalid-argument', 'No job description text');

  // 3. Mask PII
  const safeText = maskPII(normalizedText);

  // 4. Trust signals
  const trustSignals = await fetchTrustSignals(data);

  // 5. LLM analysis
  const llmResult = await analyzeWithGemini(safeText, trustSignals);

  // 6. ML classifier
  const mlResult = await runMLClassifier({
    ...trustSignals,
    ...llmResult,
  });

  // 7. Score fusion
  const final = fuseScores({
    llmConfidence: llmResult.confidence,
    mlScore: mlResult.score,
    webTrustScore: trustSignals.webTrustScore,
    behavioralFlags: trustSignals.behavioralFlags,
    communityReports: trustSignals.communityReports,
    verdict: llmResult.verdict,
    reasons: llmResult.reasons,
    highlightedText: llmResult.highlightedText,
    metadata: trustSignals.metadata,
  });

  // 8. Store in Firestore
  const docRef = admin.firestore().collection('users').doc(uid).collection('jobVerifications').doc();
  await docRef.set({
    inputType,
    score: final.score,
    verdict: final.verdict,
    reasons: final.reasons,
    highlightedText: final.highlightedText,
    createdAt: admin.firestore.FieldValue.serverTimestamp(),
    metadata: final.metadata,
    linkedContributionId: data.linkedContributionId || null,
  });

  // 9. Update usage metrics
  const repRef = admin.firestore().collection('users').doc(uid).collection('reputation').doc('main');
  await repRef.set({
    jobVerificationsCount: admin.firestore.FieldValue.increment(1),
    safeJobRatio: admin.firestore.FieldValue.increment(final.verdict === 'Safe' ? 1 : 0),
  }, { merge: true });

  // 10. Return result
  return final;
}
);
