import { z } from "zod";

export const logEntrySchema = z.object({
  type: z.enum(["feeding", "diaper", "sleep", "temperature", "observation", "medication"]),
  loggedAt: z.string().min(1),
  note: z.string().max(500).optional()
});

export const shiftSchema = z.object({
  caregiverId: z.string().min(1),
  startAt: z.string().min(1),
  endAt: z.string().min(1),
  wakeMeOnlyIf: z.string().max(240).optional()
});

export const questionBuilderSchema = z.object({
  observations: z.array(z.string()).min(1)
});

export const supportTaskSchema = z.object({
  title: z.string().min(2).max(120),
  assignedToId: z.string().optional()
});

