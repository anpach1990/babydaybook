"use server";

import { FeedingType, NappyType, ReminderType } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { z } from "zod";

import { getFirstBaby } from "@/lib/data";
import { prisma } from "@/lib/prisma";

const textField = z.string().trim().optional().transform(value => value || undefined);

const babySchema = z.object({
  name: z.string().trim().min(1, "Name is required"),
  dateOfBirth: z.string().min(1, "Date of birth is required"),
  feedingType: z.nativeEnum(FeedingType),
  notes: textField,
});

const feedSchema = z.object({
  time: z.string().min(1),
  amountMl: z.coerce.number().int().min(0).optional(),
  side: textField,
  notes: textField,
});

const sleepSchema = z.object({
  startTime: z.string().min(1),
  endTime: z.string().optional(),
  notes: textField,
});

const nappySchema = z.object({
  time: z.string().min(1),
  type: z.nativeEnum(NappyType),
  notes: textField,
});

const growthSchema = z.object({
  date: z.string().min(1),
  weightKg: z.coerce.number().min(0).optional(),
  lengthCm: z.coerce.number().min(0).optional(),
  headCm: z.coerce.number().min(0).optional(),
  notes: textField,
});

const reminderSchema = z.object({
  title: z.string().trim().min(1, "Title is required"),
  type: z.nativeEnum(ReminderType),
  dueDate: z.string().min(1),
  notes: textField,
});

async function getRequiredBaby() {
  const baby = await getFirstBaby();
  if (!baby) {
    throw new Error("Baby profile not found");
  }
  return baby;
}

function toOptionalNumber(value: FormDataEntryValue | null) {
  if (typeof value !== "string" || value.trim() === "") {
    return undefined;
  }
  return Number(value);
}

function refreshAllRelevantPaths() {
  revalidatePath("/");
  revalidatePath("/baby");
  revalidatePath("/track");
  revalidatePath("/reminders");
}

export async function updateBabyProfile(formData: FormData) {
  const baby = await getRequiredBaby();
  const parsed = babySchema.parse({
    name: formData.get("name"),
    dateOfBirth: formData.get("dateOfBirth"),
    feedingType: formData.get("feedingType"),
    notes: formData.get("notes"),
  });

  await prisma.baby.update({
    where: { id: baby.id },
    data: {
      name: parsed.name,
      dateOfBirth: new Date(parsed.dateOfBirth),
      feedingType: parsed.feedingType,
      notes: parsed.notes,
    },
  });

  refreshAllRelevantPaths();
}

export async function createFeedEvent(formData: FormData) {
  const baby = await getRequiredBaby();
  const parsed = feedSchema.parse({
    time: formData.get("time"),
    amountMl: toOptionalNumber(formData.get("amountMl")),
    side: formData.get("side"),
    notes: formData.get("notes"),
  });

  await prisma.feedEvent.create({
    data: {
      babyId: baby.id,
      time: new Date(parsed.time),
      amountMl: parsed.amountMl,
      side: parsed.side,
      notes: parsed.notes,
    },
  });

  refreshAllRelevantPaths();
}

export async function createSleepEvent(formData: FormData) {
  const baby = await getRequiredBaby();
  const parsed = sleepSchema.parse({
    startTime: formData.get("startTime"),
    endTime: formData.get("endTime") || undefined,
    notes: formData.get("notes"),
  });

  await prisma.sleepEvent.create({
    data: {
      babyId: baby.id,
      startTime: new Date(parsed.startTime),
      endTime: parsed.endTime ? new Date(parsed.endTime) : undefined,
      notes: parsed.notes,
    },
  });

  refreshAllRelevantPaths();
}

export async function createNappyEvent(formData: FormData) {
  const baby = await getRequiredBaby();
  const parsed = nappySchema.parse({
    time: formData.get("time"),
    type: formData.get("type"),
    notes: formData.get("notes"),
  });

  await prisma.nappyEvent.create({
    data: {
      babyId: baby.id,
      time: new Date(parsed.time),
      type: parsed.type,
      notes: parsed.notes,
    },
  });

  refreshAllRelevantPaths();
}

export async function createGrowthEvent(formData: FormData) {
  const baby = await getRequiredBaby();
  const parsed = growthSchema.parse({
    date: formData.get("date"),
    weightKg: toOptionalNumber(formData.get("weightKg")),
    lengthCm: toOptionalNumber(formData.get("lengthCm")),
    headCm: toOptionalNumber(formData.get("headCm")),
    notes: formData.get("notes"),
  });

  await prisma.growthEvent.create({
    data: {
      babyId: baby.id,
      date: new Date(parsed.date),
      weightKg: parsed.weightKg,
      lengthCm: parsed.lengthCm,
      headCm: parsed.headCm,
      notes: parsed.notes,
    },
  });

  refreshAllRelevantPaths();
}

export async function addReminder(formData: FormData) {
  const baby = await getRequiredBaby();
  const parsed = reminderSchema.parse({
    title: formData.get("title"),
    type: formData.get("type"),
    dueDate: formData.get("dueDate"),
    notes: formData.get("notes"),
  });

  await prisma.reminder.create({
    data: {
      babyId: baby.id,
      title: parsed.title,
      type: parsed.type,
      dueDate: new Date(parsed.dueDate),
      notes: parsed.notes,
    },
  });

  refreshAllRelevantPaths();
}

export async function completeReminder(formData: FormData) {
  const reminderId = z.string().min(1).parse(formData.get("reminderId"));

  await prisma.reminder.update({
    where: { id: reminderId },
    data: { completed: true },
  });

  refreshAllRelevantPaths();
}
