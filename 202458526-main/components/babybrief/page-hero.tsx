import { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { PagePhotoCard } from "@/components/ui/page-photo-card";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  image: { src: string; alt: string };
  cta?: { href: string; label: string };
  secondary?: ReactNode;
  priority?: boolean;
};

export function PageHero({ eyebrow, title, description, image, cta, secondary, priority = false }: PageHeroProps) {
  return (
    <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
      <div className="space-y-5">
        <Badge label={eyebrow} tone="soft" />
        <div className="space-y-4">
          <h1 className="max-w-3xl font-heading text-4xl leading-tight text-ink sm:text-[3.2rem]">
            {title}
          </h1>
          <p className="max-w-2xl text-base leading-7 text-ink/68 sm:text-lg">{description}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          {cta ? <ButtonLink href={cta.href}>{cta.label}</ButtonLink> : null}
          {secondary}
        </div>
      </div>
      <PagePhotoCard src={image.src} alt={image.alt} priority={priority} className="mx-auto w-full max-w-sm lg:mx-0" />
    </section>
  );
}

