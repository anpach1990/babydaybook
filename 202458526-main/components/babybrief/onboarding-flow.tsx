"use client";

import { useState } from "react";
import { ButtonLink, Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const steps = [
  { title: "Baby name", description: "Start with the name you’ll be tracking under at 3 AM." },
  { title: "Baby date of birth", description: "Keep the essentials in one place for pediatrician prep and admin." },
  { title: "Add partner", description: "Set up shared care so handoffs and requests do not depend on memory." },
  { title: "Choose night shift style", description: "Decide how you want to split the night before you are exhausted." },
  { title: "Start tracking", description: "Go straight into Track or Night mode when you are ready." }
] as const;

export function OnboardingFlow() {
  const [step, setStep] = useState(0);
  const [babyName, setBabyName] = useState("");
  const [dob, setDob] = useState("");
  const [partner, setPartner] = useState("");
  const [nightStyle, setNightStyle] = useState("split shifts");

  return (
    <Card title="Quick setup flow" subtitle={`Step ${step + 1} of ${steps.length}`}>
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-semibold text-ink">{steps[step].title}</h3>
          <p className="mt-1 text-sm leading-6 text-ink/66">{steps[step].description}</p>
        </div>

        {step === 0 ? (
          <input className="min-h-[52px] w-full rounded-[1.2rem] border border-border/70 bg-white/90 px-4 text-sm" value={babyName} onChange={(event) => setBabyName(event.target.value)} placeholder="Baby name" />
        ) : null}
        {step === 1 ? (
          <input className="min-h-[52px] w-full rounded-[1.2rem] border border-border/70 bg-white/90 px-4 text-sm" type="date" value={dob} onChange={(event) => setDob(event.target.value)} />
        ) : null}
        {step === 2 ? (
          <input className="min-h-[52px] w-full rounded-[1.2rem] border border-border/70 bg-white/90 px-4 text-sm" value={partner} onChange={(event) => setPartner(event.target.value)} placeholder="Partner email or name" />
        ) : null}
        {step === 3 ? (
          <select className="min-h-[52px] w-full rounded-[1.2rem] border border-border/70 bg-white/90 px-4 text-sm" value={nightStyle} onChange={(event) => setNightStyle(event.target.value)}>
            <option value="split shifts">Split shifts</option>
            <option value="take turns">Take turns each wake-up</option>
            <option value="one parent on point">One parent on point, one for backup</option>
          </select>
        ) : null}
        {step === 4 ? (
          <div className="grid gap-3 sm:grid-cols-2">
            <ButtonLink href="/track">Start tracking</ButtonLink>
            <ButtonLink href="/night" variant="secondary">
              Open night mode
            </ButtonLink>
          </div>
        ) : null}

        <div className="flex flex-wrap gap-3">
          {step > 0 ? (
            <Button variant="secondary" onClick={() => setStep((current) => Math.max(0, current - 1))}>
              Back
            </Button>
          ) : null}
          {step < steps.length - 1 ? <Button onClick={() => setStep((current) => Math.min(steps.length - 1, current + 1))}>Continue</Button> : null}
        </div>
      </div>
    </Card>
  );
}
