import Image from "next/image";

type PagePhotoCardProps = {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
};

export function PagePhotoCard({ src, alt, className = "", priority = false }: PagePhotoCardProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-[2rem] border border-white/70 bg-gradient-to-br from-[#fff7f0] via-[#faefe5] to-[#f0e1d5] p-3 shadow-card ${className}`}
    >
      <div className="absolute -left-8 top-4 h-28 w-28 rounded-full bg-peach/18 blur-3xl" />
      <div className="absolute -right-6 bottom-3 h-32 w-32 rounded-full bg-rose/14 blur-3xl" />
      <div className="relative overflow-hidden rounded-[1.6rem] border border-white/75 bg-paper shadow-soft">
        <div className="relative aspect-[4/5] w-full">
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            sizes="(max-width: 768px) 70vw, 320px"
            className="object-cover object-center"
          />
        </div>
      </div>
    </div>
  );
}
