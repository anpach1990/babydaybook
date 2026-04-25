"use client";

import { FormEvent, useState } from "react";
import { useBabyName } from "@/components/providers/baby-name-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PagePhotoCard } from "@/components/ui/page-photo-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { pageImages } from "@/lib/page-images";
import { getAssistantReply, getFamilyHandoff, getRoutineSnapshot, getRoutineTrackingNote, getWeeklyKeepsake } from "@/lib/recommendations";

type ChatMessage = {
  role: "user" | "assistant";
  text: string;
};

const starterPrompts = [
  "Summarize today's logs",
  "Find the last feed, nap, and diaper",
  "Create a family handoff",
  "Turn this note into a memory card: Loved the blue blanket today",
  "Create a weekly keepsake",
  "Help me organize photos for Month 5"
];

export default function AssistantPage() {
  const { babyName } = useBabyName();
  const snapshot = getRoutineSnapshot();
  const handoff = getFamilyHandoff(babyName);
  const keepsake = getWeeklyKeepsake(babyName);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      text: "I can help organize logs, memory notes, handoffs, and keepsakes. I do not give baby care advice."
    }
  ]);
  const [input, setInput] = useState("");

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const prompt = input.trim();
    if (!prompt) return;

    const reply = getAssistantReply(prompt, babyName);
    setMessages((prev) => [...prev, { role: "user", text: prompt }, { role: "assistant", text: reply }]);
    setInput("");
  };

  const runPrompt = (prompt: string) => {
    const reply = getAssistantReply(prompt, babyName);
    setMessages((prev) => [...prev, { role: "user", text: prompt }, { role: "assistant", text: reply }]);
  };

  return (
    <div className="space-y-6 fade-in-up">
      <section className="relative overflow-hidden rounded-soft border border-white/70 bg-paper/92 px-5 py-6 shadow-card sm:px-7">
        <div className="absolute -right-10 top-0 h-36 w-36 rounded-full bg-peach/18 blur-3xl" />
        <div className="grid items-center gap-5 lg:grid-cols-[1.08fr_0.92fr]">
          <div className="space-y-4">
            <Badge label="Calm companion" tone="soft" />
            <SectionHeading
              title="A calm helper for logs, memories, and handoffs."
              description="Use this space to summarize the day, find the latest entry, draft a reminder, turn a note into a memory card, or organize a keepsake page."
            />
          </div>
          <div className="flex justify-center lg:justify-end">
            <PagePhotoCard {...pageImages.assistant} className="w-full max-w-[18rem]" />
          </div>
        </div>
      </section>

      <Card title="Suggested prompts" subtitle="A few easy ways to organize the day" className="bg-gradient-to-r from-shell/75 via-paper to-rose/10">
        <div className="flex flex-wrap gap-2">
          {starterPrompts.map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => runPrompt(prompt)}
              className="rounded-full border border-border bg-paper px-4 py-2.5 text-sm font-semibold text-ink shadow-sm hover:bg-shell/70"
            >
              {prompt}
            </button>
          ))}
        </div>
      </Card>

      <div className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
        <Card title="Assistant notes" subtitle="Organizing help only" className="warm-panel">
          <div className="mb-4 space-y-3">
            {messages.map((message, idx) => (
              <div
                key={`${message.role}-${idx}`}
                className={`max-w-[94%] whitespace-pre-line rounded-[1.4rem] px-4 py-3 text-sm leading-7 ${
                  message.role === "assistant"
                    ? "bg-shell/70 text-ink shadow-sm"
                    : "ml-auto border border-border bg-paper text-ink"
                }`}
              >
                {message.text}
              </div>
            ))}
          </div>

          <form onSubmit={submit} className="space-y-3">
            <textarea
              rows={4}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder='Try: "Help me organize photos for Month 5"'
              className="w-full rounded-[1.35rem] border border-border bg-paper px-4 py-3 text-sm shadow-sm"
            />
            <Button type="submit" className="w-full sm:w-auto">
              Save this for me
            </Button>
          </form>
        </Card>

        <div className="space-y-4">
          <Card title="Latest snapshot" className="bg-gradient-to-br from-paper to-shell/80">
            <div className="space-y-3 text-sm leading-7 text-ink/80">
              <p>{snapshot.lastFeed}</p>
              <p>{snapshot.lastNap}</p>
              <p>{snapshot.lastDiaper}</p>
            </div>
          </Card>

          <Card title="Family handoff preview">
            <p className="text-sm leading-7 text-ink/78">{handoff.summary}</p>
          </Card>

          <Card title="Weekly keepsake preview">
            <p className="text-sm leading-7 text-ink/78">{keepsake.summary}</p>
          </Card>

          <Card title="App scope note">
            <p className="text-sm leading-7 text-ink/78">{getRoutineTrackingNote()}</p>
          </Card>
        </div>
      </div>
    </div>
  );
}
