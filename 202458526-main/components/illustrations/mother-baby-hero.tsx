import Image from "next/image";

export function MotherBabyHero() {
  return (
    <div className="relative mx-auto w-full max-w-[19rem] rounded-[2rem] border border-white/70 bg-gradient-to-b from-[#fcf5ee] via-[#f8eee5] to-[#f1e2d6] p-3 shadow-glow sm:p-4">
      <div className="absolute -left-6 top-8 h-28 w-28 rounded-full bg-[#efcabc]/45 blur-3xl" />
      <div className="absolute -right-8 top-3 h-32 w-32 rounded-full bg-[#ead9cb]/70 blur-3xl" />
      <div className="absolute bottom-3 left-10 h-16 w-24 rounded-full bg-white/35 blur-2xl" />

      <div className="relative overflow-hidden rounded-[1.65rem] border border-white/75 bg-paper shadow-card">
        <div className="relative aspect-[4/5] w-full">
          <Image
            src="/images/mother-baby-hero-photoreal.png"
            alt="Mother holding her baby close in a warm, calm portrait"
            fill
            priority
            sizes="(max-width: 1024px) 280px, 320px"
            className="object-cover object-center"
          />
        </div>
        <div className="pointer-events-none absolute inset-0 rounded-[1.65rem] ring-1 ring-white/55" />
      </div>
    </div>
  );
}
