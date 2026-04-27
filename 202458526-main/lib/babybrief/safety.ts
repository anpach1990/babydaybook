const EMERGENCY_KEYWORDS = [
  "not breathing",
  "blue lips",
  "unresponsive",
  "seizure",
  "limp",
  "choking",
  "cannot wake",
  "severe allergic reaction",
  "stopped breathing",
  "turning blue",
  "not waking up"
];

const FORBIDDEN_MEDICAL_PHRASES = [
  "your baby is fine",
  "this is normal",
  "you do not need to call",
  "give tylenol",
  "give medication",
  "diagnosis",
  "treatment plan",
  "try this treatment",
  "change formula",
  "safe to wait",
  "no need to worry"
];

export const MEDICAL_SAFETY_NOTICE =
  "BabyBrief does not provide medical advice, diagnosis, treatment, or medication dosing. It helps you track observations and prepare for conversations with your pediatrician. For urgent concerns, contact emergency services.";

export const EMERGENCY_BANNER_TEXT = "This may be urgent. Contact emergency services now.";

export function detectEmergencyKeywords(text: string) {
  const lower = text.toLowerCase();
  return EMERGENCY_KEYWORDS.some((keyword) => lower.includes(keyword));
}

export function containsForbiddenMedicalPhrase(text: string) {
  const lower = text.toLowerCase();
  return FORBIDDEN_MEDICAL_PHRASES.some((phrase) => lower.includes(phrase));
}

