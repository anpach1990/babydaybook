import type { EmotionalMoment, EmotionalMomentAttachment, EmotionalMomentAttachmentType, EmotionalMomentType, EmotionalMomentVisibility } from "@/lib/babybrief/types";

export interface CreateEmotionalMomentInput {
  familyId: string;
  babyId: string;
  caregiverId: string;
  title: string;
  body: string;
  momentType: EmotionalMomentType;
  occurredAt: string;
  visibility: EmotionalMomentVisibility;
  includeInExport: boolean;
  linkedLogId?: string;
  linkedShiftId?: string;
  isFavorite?: boolean;
  tags?: string[];
  attachments?: EmotionalMomentAttachment[];
}

export const EMOTIONAL_MOMENT_TYPES: EmotionalMomentType[] = [
  "Sweet moment",
  "First time",
  "Funny moment",
  "Hard moment",
  "Small win",
  "Gratitude",
  "Partner appreciation",
  "Baby milestone memory",
  "Family visit memory",
  "I want to remember this",
  "That was really hard"
];

export const EMOTIONAL_MOMENT_PROMPTS = [
  "What do you want to remember from today?",
  "What made you smile?",
  "What was hard but you got through?",
  "What did your partner do that helped?",
  "What tiny win happened today?",
  "What did the baby do that felt special?",
  "What do you want to tell your future self?"
];

const DISALLOWED_CLINICAL_LANGUAGE = [
  "postpartum depression",
  "postpartum anxiety",
  "therapy",
  "diagnosis",
  "clinical",
  "counseling",
  "mental health disorder"
];

export function createEmotionalMoment(input: CreateEmotionalMomentInput): EmotionalMoment {
  const now = new Date().toISOString();
  const id = `moment-${Date.now()}`;

  return {
    id,
    familyId: input.familyId,
    babyId: input.babyId,
    caregiverId: input.caregiverId,
    title: input.title.trim(),
    body: input.body.trim(),
    momentType: input.momentType,
    occurredAt: input.occurredAt,
    visibility: input.visibility,
    includeInExport: input.includeInExport,
    linkedLogId: input.linkedLogId,
    linkedShiftId: input.linkedShiftId,
    isFavorite: input.isFavorite ?? false,
    createdAt: now,
    updatedAt: now,
    attachments: input.attachments ?? [],
    tags: (input.tags ?? [])
      .map((tag) => tag.trim())
      .filter(Boolean)
      .map((tag, index) => ({
        id: `${id}-tag-${index}`,
        emotionalMomentId: id,
        value: tag,
        createdAt: now
      }))
  };
}

export function createAttachment(type: EmotionalMomentAttachmentType, url: string, filename?: string): EmotionalMomentAttachment {
  const id = `attachment-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  return {
    id,
    emotionalMomentId: "",
    type,
    url,
    filename,
    createdAt: new Date().toISOString()
  };
}

export function getVisibleMoments(moments: EmotionalMoment[], caregiverId: string) {
  return moments.filter((moment) => moment.visibility === "FAMILY" || moment.caregiverId === caregiverId);
}

export function getExportableMoments(moments: EmotionalMoment[]) {
  return moments.filter((moment) => moment.includeInExport);
}

export function buildBabyJournalExport(input: {
  babyName: string;
  caregiverNames: Record<string, string>;
  moments: EmotionalMoment[];
}) {
  const selected = getExportableMoments(input.moments)
    .sort((a, b) => +new Date(a.occurredAt) - +new Date(b.occurredAt))
    .map((moment) => {
      const caregiverName = input.caregiverNames[moment.caregiverId] || "Caregiver";
      const tags = moment.tags.length ? `Tags: ${moment.tags.map((tag) => tag.value).join(", ")}` : "";
      return `- ${new Date(moment.occurredAt).toLocaleString()}\n  ${moment.title} (${moment.momentType})\n  ${moment.body}\n  By: ${caregiverName}${tags ? `\n  ${tags}` : ""}`;
    });

  return `Baby Journal for ${input.babyName}\n\n${selected.join("\n\n")}\n\nThis is for remembering, not for judging.`;
}

export function hasClinicalEmotionLanguage(text: string) {
  const lower = text.toLowerCase();
  return DISALLOWED_CLINICAL_LANGUAGE.some((phrase) => lower.includes(phrase));
}
