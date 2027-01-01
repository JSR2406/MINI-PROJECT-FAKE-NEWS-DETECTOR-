import { test, expect, vi } from "vitest";
import { reviewClaim, MAX_CLAIM_LENGTH } from './claimReview';
import cases from './fixtures/reviewEval.json';

test.each(cases)('$id: cue and evidence-state contract never decides truth', item => {
  const result = reviewClaim(item.claim, item.source);
  expect(result.ok).toBe(true);
  expect(result.verdict).toBe('unverified');
  expect(result.truthAssessment).toBeNull();
  expect(result.confidence).toBeNull();
  expect(result.verificationPerformed).toBe(false);
  expect(result.modelUsed).toBe(false);
  expect(result.source.verified).toBe(false);
  expect(result.source.status).toBe(item.sourceStatus);
  expect(result.cues.map(c => c.id)).toEqual(item.cues);
  result.cues.forEach(c => expect(item.claim).toContain(c.excerpt));
  expect(reviewClaim(item.claim, item.source)).toEqual(result);
});

test('bounded input, deterministic empty abstention and no URL secret echo',()=>{
  expect(reviewClaim(' ').ok).toBe(false);
  expect(reviewClaim(null).ok).toBe(false);
  expect(reviewClaim('x'.repeat(MAX_CLAIM_LENGTH + 1)).ok).toBe(false);
  const result = reviewClaim('Synthetic claim','https://example.invalid/private-path?token=SYNTHETIC_SECRET');
  expect(result.source.hostname).toBe('example.invalid');
  expect(JSON.stringify(result)).not.toContain('SYNTHETIC_SECRET');
  expect(JSON.stringify(result)).not.toContain('private-path');
});

test('review never contacts network or stores the input',()=>{
  const original = global.fetch;
  const request = vi.fn(() => { throw new Error('Network should not be used'); });
  global.fetch = request;
  const storage = vi.spyOn(Storage.prototype,'setItem');
  try {
    reviewClaim('URGENT!!!','https://example.invalid/');
    expect(request).not.toHaveBeenCalled();
    expect(storage).not.toHaveBeenCalled();
  } finally { global.fetch=original; storage.mockRestore(); }
});
