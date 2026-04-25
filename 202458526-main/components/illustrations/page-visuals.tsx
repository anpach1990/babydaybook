function VisualFrame({
  children,
  className = "",
  ariaLabel
}: {
  children: React.ReactNode;
  className?: string;
  ariaLabel: string;
}) {
  return (
    <div
      role="img"
      aria-label={ariaLabel}
      className={`relative overflow-hidden rounded-[1.9rem] border border-white/70 bg-gradient-to-br from-[#fff8f1] via-[#fbf1e8] to-[#f3e5d8] p-4 shadow-card ${className}`}
    >
      <div className="absolute -left-8 top-4 h-24 w-24 rounded-full bg-rose/14 blur-3xl" />
      <div className="absolute -right-6 bottom-2 h-28 w-28 rounded-full bg-peach/18 blur-3xl" />
      <div className="relative">{children}</div>
    </div>
  );
}

export function NurseryStillLifeVisual() {
  return (
    <VisualFrame ariaLabel="Soft nursery still life with baby bottle, folded blanket, and toy" className="max-w-[19rem]">
      <div className="rounded-[1.5rem] bg-[#fffdfa] p-4 ring-1 ring-white/70">
        <svg viewBox="0 0 320 320" className="h-auto w-full">
          <rect x="30" y="240" width="260" height="28" rx="14" fill="#e8d7c8" />
          <rect x="90" y="78" width="56" height="126" rx="24" fill="#f5d7c7" />
          <rect x="106" y="54" width="24" height="32" rx="10" fill="#efd7c4" />
          <rect x="98" y="102" width="40" height="8" rx="4" fill="#fff7f0" opacity="0.85" />
          <rect x="98" y="126" width="40" height="8" rx="4" fill="#fff7f0" opacity="0.85" />
          <rect x="98" y="150" width="40" height="8" rx="4" fill="#fff7f0" opacity="0.85" />
          <path d="M180 116c24-28 66-28 90 0" stroke="#d8b29f" strokeWidth="18" strokeLinecap="round" fill="none" />
          <circle cx="208" cy="154" r="26" fill="#d5c1aa" />
          <circle cx="246" cy="154" r="26" fill="#c8d8c6" />
          <circle cx="227" cy="135" r="24" fill="#f0c7b7" />
          <rect x="177" y="182" width="80" height="50" rx="24" fill="#efe3d7" />
          <path d="M48 220c40-46 92-46 136 0" stroke="#d6c3b1" strokeWidth="20" strokeLinecap="round" fill="none" />
        </svg>
      </div>
    </VisualFrame>
  );
}

export function ScrapbookCollageVisual() {
  return (
    <VisualFrame ariaLabel="Scrapbook collage with baby portrait cards, hearts, and memory paper pieces" className="max-w-[20rem] rotate-[-1.5deg]">
      <div className="grid gap-3">
        <div className="rotate-[-2deg] rounded-[1.3rem] bg-[#fffaf4] p-3 shadow-soft">
          <div className="rounded-[1.1rem] bg-gradient-to-br from-[#f2cfbf] via-[#efdbc9] to-[#e3cfbe] p-3">
            <svg viewBox="0 0 240 160" className="h-auto w-full">
              <circle cx="124" cy="60" r="30" fill="#f4cbb7" />
              <path d="M88 132c12-28 28-42 36-42s24 14 36 42" fill="#ecd8cb" />
              <circle cx="84" cy="78" r="14" fill="#d7b9a7" />
              <circle cx="164" cy="84" r="12" fill="#c9d7c2" />
              <path d="M42 34h30l10 18H52z" fill="#f0b7b7" opacity="0.8" />
            </svg>
          </div>
        </div>
        <div className="grid grid-cols-[1.1fr_0.9fr] gap-3">
          <div className="rounded-[1.2rem] bg-[#fff7ef] p-4 shadow-soft">
            <div className="space-y-2">
              <div className="h-3 w-3/4 rounded-full bg-rose/25" />
              <div className="h-3 w-full rounded-full bg-shell" />
              <div className="h-3 w-5/6 rounded-full bg-peach/20" />
            </div>
          </div>
          <div className="rounded-[1.2rem] bg-[#fdf4ea] p-4 shadow-soft">
            <svg viewBox="0 0 120 120" className="h-20 w-full">
              <path d="M60 95C32 77 16 58 16 40c0-12 10-22 22-22 9 0 18 5 22 13 4-8 13-13 22-13 12 0 22 10 22 22 0 18-16 37-44 55z" fill="#ebb4b5" />
            </svg>
          </div>
        </div>
      </div>
    </VisualFrame>
  );
}

export function AlbumPolaroidVisual() {
  return (
    <VisualFrame ariaLabel="Baby album visual with polaroid photo cards and soft tape accents" className="max-w-[20rem]">
      <div className="space-y-4">
        {[0, 1].map((index) => (
          <div
            key={index}
            className={`rounded-[1.3rem] bg-[#fffaf4] p-3 shadow-soft ${index === 0 ? "rotate-[-2deg]" : "translate-x-6 rotate-[3deg]"}`}
          >
            <div className="mx-auto h-5 w-14 rounded-full bg-[#f1dccf]" />
            <div className="mt-3 overflow-hidden rounded-[1.1rem] bg-gradient-to-br from-[#f3cfbf] via-[#eddccf] to-[#d9cabf]">
              <svg viewBox="0 0 240 180" className="h-auto w-full">
                <circle cx="120" cy="70" r="34" fill="#f5ceb9" />
                <path d="M80 150c16-36 34-52 40-52 8 0 26 16 40 52" fill="#e7d7ca" />
                <circle cx="60" cy="90" r="18" fill="#d5c6b8" />
                <circle cx="184" cy="92" r="16" fill="#c7d8c9" />
              </svg>
            </div>
            <div className="mt-4 h-3 w-3/5 rounded-full bg-shell" />
          </div>
        ))}
      </div>
    </VisualFrame>
  );
}

export function PlayfulNotesVisual() {
  return (
    <VisualFrame ariaLabel="Playful notes visual with tags, stars, and baby detail card" className="max-w-[18rem]">
      <div className="grid gap-3">
        <div className="rounded-[1.35rem] bg-[#fffaf4] p-4 shadow-soft">
          <svg viewBox="0 0 220 120" className="h-auto w-full">
            <circle cx="60" cy="56" r="28" fill="#f4cdb7" />
            <circle cx="138" cy="34" r="10" fill="#e9b8b7" />
            <circle cx="166" cy="62" r="8" fill="#d9c7b4" />
            <path d="M104 86h78" stroke="#d9ccb8" strokeWidth="12" strokeLinecap="round" />
            <path d="M104 108h56" stroke="#ead8cb" strokeWidth="12" strokeLinecap="round" />
          </svg>
        </div>
        <div className="flex flex-wrap gap-2">
          {["Nickname", "Little sound", "Family meaning"].map((chip) => (
            <span key={chip} className="rounded-full bg-paper px-3 py-2 text-xs font-semibold text-ink/72 shadow-soft">
              {chip}
            </span>
          ))}
        </div>
      </div>
    </VisualFrame>
  );
}

export function LetterPaperVisual() {
  return (
    <VisualFrame ariaLabel="Soft letter paper with sleeping baby hand and folded blanket tones" className="max-w-[19rem]">
      <div className="rounded-[1.45rem] bg-[#fffaf5] p-4 shadow-soft">
        <div className="rounded-[1.2rem] bg-gradient-to-br from-[#efe0d1] via-[#f7ece4] to-[#e4d4c9] p-4">
          <svg viewBox="0 0 260 180" className="h-auto w-full">
            <rect x="22" y="22" width="216" height="136" rx="20" fill="#fff8f1" />
            <path d="M52 58h126" stroke="#eddacc" strokeWidth="10" strokeLinecap="round" />
            <path d="M52 82h146" stroke="#f1e1d6" strokeWidth="10" strokeLinecap="round" />
            <path d="M52 106h110" stroke="#f4e7de" strokeWidth="10" strokeLinecap="round" />
            <circle cx="194" cy="118" r="26" fill="#f4ceb7" />
            <circle cx="214" cy="134" r="14" fill="#e8d8cb" />
          </svg>
        </div>
      </div>
    </VisualFrame>
  );
}

export function ConnectedHeartsVisual() {
  return (
    <VisualFrame ariaLabel="Warm family moment with parent and baby shapes connected by soft hearts" className="max-w-[20rem]">
      <div className="rounded-[1.5rem] bg-[#fffaf4] p-4 shadow-soft">
        <svg viewBox="0 0 280 220" className="h-auto w-full">
          <circle cx="92" cy="68" r="34" fill="#f3c8b3" />
          <circle cx="168" cy="96" r="24" fill="#f7d7c6" />
          <path d="M54 188c18-52 44-74 58-74 18 0 40 22 58 74" fill="#e9d8ca" />
          <path d="M140 188c10-28 22-40 32-40 12 0 24 12 34 40" fill="#d9c8bb" />
          <path d="M122 34c10-14 24-14 34 0" stroke="#ebb5b8" strokeWidth="10" strokeLinecap="round" fill="none" />
          <path d="M190 42c8-12 20-12 28 0" stroke="#c9d9c6" strokeWidth="8" strokeLinecap="round" fill="none" />
        </svg>
      </div>
    </VisualFrame>
  );
}

export function RitualMomentsVisual() {
  return (
    <VisualFrame ariaLabel="Cozy daily ritual visual with moon, stroller path, and bedtime stars" className="max-w-[19rem]">
      <div className="grid gap-3">
        <div className="rounded-[1.35rem] bg-[#fff8f2] p-4 shadow-soft">
          <svg viewBox="0 0 240 140" className="h-auto w-full">
            <circle cx="48" cy="46" r="18" fill="#f2c77f" />
            <path d="M112 88c22-22 42-34 58-34 12 0 24 7 36 22" stroke="#d6c4b4" strokeWidth="16" strokeLinecap="round" fill="none" />
            <circle cx="140" cy="104" r="18" fill="#d9c8bc" />
            <circle cx="188" cy="104" r="18" fill="#d9c8bc" />
            <circle cx="198" cy="36" r="14" fill="#eadbb6" />
            <circle cx="216" cy="26" r="4" fill="#eab6b7" />
            <circle cx="226" cy="44" r="4" fill="#c8d7c5" />
          </svg>
        </div>
        <div className="grid grid-cols-3 gap-2 text-center text-xs font-semibold text-ink/66">
          <div className="rounded-full bg-paper px-2 py-2 shadow-soft">Morning</div>
          <div className="rounded-full bg-paper px-2 py-2 shadow-soft">Daytime</div>
          <div className="rounded-full bg-paper px-2 py-2 shadow-soft">Bedtime</div>
        </div>
      </div>
    </VisualFrame>
  );
}

export function EditorialKeepsakeVisual() {
  return (
    <VisualFrame ariaLabel="Editorial keepsake album with featured baby photo block and monthly notes" className="max-w-[20rem]">
      <div className="grid gap-3">
        <div className="rounded-[1.45rem] bg-[#fffaf4] p-3 shadow-soft">
          <div className="overflow-hidden rounded-[1.2rem] bg-gradient-to-br from-[#efcab9] via-[#eadfd4] to-[#cfdfcc]">
            <svg viewBox="0 0 260 180" className="h-auto w-full">
              <circle cx="132" cy="70" r="34" fill="#f6d2bf" />
              <path d="M88 156c18-40 34-56 44-56s26 16 44 56" fill="#e7d8cc" />
              <path d="M36 140c26-24 50-36 72-36" stroke="#d5b9a6" strokeWidth="12" strokeLinecap="round" fill="none" />
            </svg>
          </div>
        </div>
        <div className="rounded-[1.35rem] bg-paper p-4 shadow-soft">
          <div className="h-3 w-24 rounded-full bg-rose/20" />
          <div className="mt-3 h-3 w-full rounded-full bg-shell" />
          <div className="mt-2 h-3 w-5/6 rounded-full bg-peach/20" />
          <div className="mt-2 h-3 w-2/3 rounded-full bg-sage/18" />
        </div>
      </div>
    </VisualFrame>
  );
}

export function CompanionCloudVisual() {
  return (
    <VisualFrame ariaLabel="Soft supportive companion illustration with clouds, stars, and baby-safe neutral shapes" className="max-w-[18rem]">
      <div className="rounded-[1.45rem] bg-[#fffaf4] p-4 shadow-soft">
        <svg viewBox="0 0 240 180" className="h-auto w-full">
          <path d="M62 116c0-18 14-32 32-32 6-20 22-32 42-32 24 0 42 18 44 42 16 2 28 16 28 32 0 18-14 32-32 32H92c-16 0-30-12-30-28z" fill="#efe4d6" />
          <circle cx="84" cy="56" r="8" fill="#e9b9b8" />
          <circle cx="150" cy="42" r="6" fill="#c7d7c5" />
          <circle cx="182" cy="74" r="5" fill="#efd3a9" />
          <rect x="82" y="116" width="76" height="12" rx="6" fill="#fff8f1" />
          <rect x="94" y="138" width="52" height="12" rx="6" fill="#fff8f1" />
        </svg>
      </div>
    </VisualFrame>
  );
}

export function PlanningStillLifeVisual() {
  return (
    <VisualFrame ariaLabel="Gentle planning image with nursery clock, pacifier, and tidy routine card" className="max-w-[19rem]">
      <div className="rounded-[1.45rem] bg-[#fffaf4] p-4 shadow-soft">
        <svg viewBox="0 0 260 180" className="h-auto w-full">
          <circle cx="74" cy="78" r="34" fill="#f8f0e6" stroke="#dccbbd" strokeWidth="8" />
          <path d="M74 78V58" stroke="#c4b2a3" strokeWidth="8" strokeLinecap="round" />
          <path d="M74 78h18" stroke="#c4b2a3" strokeWidth="8" strokeLinecap="round" />
          <path d="M164 60c18 0 32 14 32 32s-14 32-32 32-32-14-32-32 14-32 32-32z" fill="#f1d1c1" />
          <circle cx="164" cy="92" r="12" fill="#fff8f1" />
          <rect x="138" y="134" width="90" height="20" rx="10" fill="#e7d8cd" />
        </svg>
      </div>
    </VisualFrame>
  );
}

export function SoftUtilityVisual() {
  return (
    <VisualFrame ariaLabel="Soft utility illustration with settings cards, leaf accents, and calm child-friendly details" className="max-w-[18rem]">
      <div className="grid gap-3">
        <div className="rounded-[1.35rem] bg-[#fffaf4] p-4 shadow-soft">
          <div className="grid gap-2">
            <div className="h-10 rounded-[1rem] bg-shell" />
            <div className="h-10 rounded-[1rem] bg-peach/18" />
            <div className="h-10 rounded-[1rem] bg-sage/14" />
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-full bg-rose/16" />
          <div className="h-14 w-10 rounded-full bg-sage/16" />
          <div className="h-10 w-10 rounded-full bg-peach/18" />
        </div>
      </div>
    </VisualFrame>
  );
}
