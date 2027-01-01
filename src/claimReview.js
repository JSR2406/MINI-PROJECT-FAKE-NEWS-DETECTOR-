// Offline evidence-triage rules: wording is not factual evidence. Every
// accepted input abstains on truth and never claims a model or source check.
export const MAX_CLAIM_LENGTH = 5000;
export const MAX_SOURCE_LENGTH = 2048;

const CUES = [
  {
    id: "forwarding_pressure",
    label: "Pressure to copy or forward",
    pattern: /\b(?:urgent(?:ly)?|share\s+(?:this\s+)?(?:now|immediately)|forward\s+(?:this\s+)?(?:to\s+everyone|now)|last\s+chance|(?:turant|jaldi)\s+(?:share|forward))\b|(?:तुरंत|अभी)\s*(?:शेयर|भेजें|फॉरवर्ड)/iu,
    guidance: "Pause before forwarding. Urgency by itself does not prove that a claim is false.",
  },
  {
    id: "absolute_certainty",
    label: "Absolute or guaranteed wording",
    pattern: /\b(?:guaranteed|always\s+works|never\s+fails|proven\s+beyond\s+doubt)\b|100\s*%\s*(?:true|certain|guaranteed|सच)/iu,
    guidance: "Look for the original evidence and its limits. Strong wording is not a factual verdict.",
  },
  {
    id: "vague_attribution",
    label: "Vague attribution or unspecified report",
    pattern: /\b(?:experts\s+say|scientists\s+say|sources\s+say|someone\s+said|a\s+leaked\s+report|they\s+don't\s+want\s+you\s+to\s+know)\b/iu,
    guidance: "Ask who made the claim and where the original report can be found.",
  },
  {
    id: "emphatic_punctuation",
    label: "Repeated emphatic punctuation",
    pattern: /!{3,}|\?{3,}/u,
    guidance: "Separate the actual claim from its presentation style.",
  },
];

function inspectSource(sourceUrl) {
  if (typeof sourceUrl !== "string") return { status: "invalid", hostname: null, verified: false };
  const source = sourceUrl.trim();
  if (!source) return { status: "missing", hostname: null, verified: false };
  if (source.length > MAX_SOURCE_LENGTH || Array.from(source).some(char => /\s/u.test(char) || char.codePointAt(0) < 32 || char.codePointAt(0) === 127)) {
    return { status: "invalid", hostname: null, verified: false };
  }
  try {
    const url = new URL(source);
    if (!["http:", "https:"].includes(url.protocol) || !/^https?:\/\//i.test(source) ||
        !url.hostname || url.username || url.password) {
      return { status: "invalid", hostname: null, verified: false };
    }
    // Return only the hostname, never echo a path/query/credentials or create a
    // clickable link. Parsing does not contact the domain or verify its identity.
    return { status: "supplied_unchecked", hostname: url.hostname, verified: false };
  } catch {
    return { status: "invalid", hostname: null, verified: false };
  }
}

export function reviewClaim(claim, sourceUrl = "") {
  if (typeof claim !== "string" || !claim.trim()) {
    return { ok: false, error: "Enter a claim to review." };
  }
  if (claim.length > MAX_CLAIM_LENGTH) {
    return { ok: false, error: `Claim exceeds ${MAX_CLAIM_LENGTH} characters. Shorten it before review.` };
  }
  const cues = CUES.flatMap(({ id, label, pattern, guidance }) => {
    const match = claim.match(pattern);
    return match ? [{ id, label, excerpt: match[0], guidance }] : [];
  });
  const source = inspectSource(sourceUrl);
  return {
    ok: true,
    verdict: "unverified",
    truthAssessment: null,
    confidence: null,
    source,
    cues,
    verificationPerformed: false,
    modelUsed: false,
    nextSteps: [
      "Identify the original claim, publisher, author and date rather than relying only on a forwarded message.",
      "Look for the original document, announcement or evidence and check the surrounding context.",
      "Seek independent corroboration; wording or a supplied hostname is not enough.",
      "Keep the claim unverified until evidence supports a conclusion. Avoid forwarding it as confirmed.",
    ],
  };
}
