import Form from "next/form";

import { PageIntro, Surface } from "@/components/ui";
import { getMockAssistantReply } from "@/lib/data";

export default async function AssistantPage({
  searchParams,
}: {
  searchParams: Promise<{ question?: string }>;
}) {
  const params = await searchParams;
  const question = params.question?.trim() ?? "";
  const reply = question ? getMockAssistantReply(question) : "";

  return (
    <div className="space-y-6">
      <PageIntro
        eyebrow="Assistant"
        title="A quiet helper"
        description="This is a small support space for questions that come up during the day. The routine and tracking stay at the centre of the product."
      />

      <Surface className="space-y-4">
        <Form action="/assistant" className="space-y-4">
          <label className="space-y-2">
            <span className="text-sm font-medium text-[var(--ink)]">What do you need help with?</span>
            <textarea
              name="question"
              defaultValue={question}
              rows={5}
              placeholder="Example: We had a short nap and a small feed. How should I think about the next hour?"
              className="w-full rounded-2xl border border-[var(--line)] bg-white px-4 py-3 text-sm leading-6"
            />
          </label>
          <button
            type="submit"
            className="inline-flex rounded-full bg-[var(--ink)] px-5 py-3 text-sm font-medium text-white"
          >
            Get a gentle suggestion
          </button>
        </Form>
      </Surface>

      <Surface className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
          Response
        </p>
        <div className="rounded-[28px] bg-white/70 p-5">
          {reply ? (
            <div className="space-y-3">
              <p className="text-sm font-medium text-[var(--muted)]">Your question</p>
              <p className="text-sm leading-7 text-[var(--ink)]">{question}</p>
              <p className="pt-2 text-sm font-medium text-[var(--muted)]">TinyRoutine</p>
              <p className="text-sm leading-7 text-[var(--ink)]">{reply}</p>
            </div>
          ) : (
            <p className="text-sm leading-6 text-[var(--muted)]">
              Ask a practical routine question and a mocked reply will appear here.
            </p>
          )}
        </div>
      </Surface>
    </div>
  );
}
