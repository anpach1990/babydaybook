"use client";

import { ChangeEvent, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { useAuth } from "@/components/providers/auth-provider";
import { getScopedStorageKey } from "@/lib/auth";

type MonthPhoto = {
  id: string;
  src: string;
  caption: string;
  memoryNote: string;
  favorite: boolean;
};

type AlbumState = Record<string, MonthPhoto[]>;

const monthLabels = Array.from({ length: 12 }, (_, index) => `Month ${index + 1}`);
const STORAGE_KEY = "babydaybook-monthly-photos";
const MAX_FILE_SIZE = 1_500_000;

function emptyAlbumState(): AlbumState {
  return monthLabels.reduce<AlbumState>((acc, label) => {
    acc[label] = [];
    return acc;
  }, {});
}

export function MonthlyPhotoAlbum({
  compact = false,
  previewMonth = "Month 5"
}: {
  compact?: boolean;
  previewMonth?: string;
}) {
  const { mounted: authMounted, isSignedIn, user } = useAuth();
  const [mounted, setMounted] = useState(false);
  const [albums, setAlbums] = useState<AlbumState>(emptyAlbumState());
  const scopedStorageKey = getScopedStorageKey(STORAGE_KEY, user?.id);

  useEffect(() => {
    if (!authMounted) return;
    setMounted(true);

    if (!isSignedIn) {
      setAlbums(emptyAlbumState());
      return;
    }

    const stored = window.localStorage.getItem(scopedStorageKey);
    if (stored) {
      try {
        setAlbums({ ...emptyAlbumState(), ...JSON.parse(stored) });
      } catch {
        setAlbums(emptyAlbumState());
      }
    }
  }, [authMounted, isSignedIn, scopedStorageKey]);

  useEffect(() => {
    if (!mounted || !isSignedIn) return;
    // TODO(real-auth): store baby photos in a private bucket or behind signed URLs only.
    // Every storage path should include the authenticated owner user id and never rely on a public path.
    window.localStorage.setItem(scopedStorageKey, JSON.stringify(albums));
  }, [albums, isSignedIn, mounted, scopedStorageKey]);

  async function onFileChange(month: string, event: ChangeEvent<HTMLInputElement>) {
    if (!isSignedIn) {
      event.target.value = "";
      return;
    }
    const file = event.target.files?.[0];
    if (!file || file.size > MAX_FILE_SIZE) {
      event.target.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const src = typeof reader.result === "string" ? reader.result : "";
      if (!src) return;

      setAlbums((prev) => ({
        ...prev,
        [month]: [
          {
            id: `${month}-${Date.now()}`,
            src,
            caption: "",
            memoryNote: "",
            favorite: prev[month].length === 0
          },
          ...prev[month]
        ].slice(0, 6)
      }));
    };
    reader.readAsDataURL(file);
    event.target.value = "";
  }

  function updatePhoto(month: string, id: string, patch: Partial<MonthPhoto>) {
    if (!isSignedIn) return;
    setAlbums((prev) => ({
      ...prev,
      [month]: prev[month].map((photo) =>
        photo.id === id
          ? { ...photo, ...patch }
          : patch.favorite
            ? { ...photo, favorite: false }
            : photo
      )
    }));
  }

  function removePhoto(month: string, id: string) {
    if (!isSignedIn) return;
    setAlbums((prev) => ({
      ...prev,
      [month]: prev[month].filter((photo) => photo.id !== id)
    }));
  }

  const allMonths = compact ? [previewMonth] : monthLabels;
  const previewCopy = useMemo(() => (albums[previewMonth] ?? []).slice(0, 4), [albums, previewMonth]);

  if (!mounted) return null;

  return (
    <div className="space-y-4">
      {compact ? (
        <div className="space-y-3">
          {!isSignedIn ? (
            <div className="rounded-[1.35rem] border border-border/80 bg-gradient-to-br from-paper via-shell/80 to-peach/10 px-4 py-4 text-sm leading-7 text-ink/76 shadow-soft">
              Create an account to safely save your baby’s logs, photos, letters, and memories across devices.
            </div>
          ) : null}
          <label className="inline-flex cursor-pointer rounded-full border border-border bg-paper px-4 py-2.5 text-sm font-semibold text-ink shadow-soft">
            Add photo
            <input type="file" accept="image/*" className="hidden" onChange={(event) => onFileChange(previewMonth, event)} />
          </label>

          {previewCopy.length ? (
            <div className="grid grid-cols-2 gap-3">
              {previewCopy.map((photo) => (
                <div key={photo.id} className="overflow-hidden rounded-[1.4rem] border border-border/70 bg-paper shadow-soft">
                  <Image
                    src={photo.src}
                    alt={photo.caption || `${previewMonth} memory`}
                    width={480}
                    height={320}
                    unoptimized
                    className="h-32 w-full object-cover"
                  />
                  <div className="p-3">
                    <p className="text-sm text-ink/72">{photo.caption || "Favorite photo memory"}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-[1.45rem] border border-dashed border-border/80 bg-paper px-4 py-8 text-center text-sm leading-7 text-ink/62">
              Add a favorite photo from this month.
            </div>
          )}
        </div>
      ) : (
        allMonths.map((month) => {
          const items = albums[month] ?? [];
          return (
            <div key={month} className="rounded-[1.6rem] border border-border/70 bg-paper/96 p-4 shadow-soft sm:p-5">
              {!isSignedIn ? (
                <div className="mb-4 rounded-[1.35rem] border border-border/80 bg-gradient-to-br from-paper via-shell/80 to-peach/10 px-4 py-4 text-sm leading-7 text-ink/76 shadow-soft">
                  Create an account to safely save your baby’s logs, photos, letters, and memories across devices.
                </div>
              ) : null}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-lg font-semibold text-ink">{month}</p>
                  <p className="text-sm text-ink/62">A private photo pocket for this month.</p>
                </div>
                <label className="inline-flex cursor-pointer rounded-full border border-border bg-paper px-4 py-2.5 text-sm font-semibold text-ink shadow-soft">
                  Add photo
                  <input type="file" accept="image/*" className="hidden" onChange={(event) => onFileChange(month, event)} />
                </label>
              </div>

              {items.length ? (
                <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {items.map((photo) => (
                    <div key={photo.id} className="overflow-hidden rounded-[1.45rem] border border-border/70 bg-[#fffaf5] shadow-soft">
                      <Image
                        src={photo.src}
                        alt={photo.caption || `${month} memory`}
                        width={720}
                        height={720}
                        unoptimized
                        className="h-48 w-full object-cover"
                      />
                      <div className="space-y-3 p-4">
                        <input
                          value={photo.caption}
                          onChange={(event) => updatePhoto(month, photo.id, { caption: event.target.value })}
                          placeholder="Optional caption"
                          className="w-full rounded-[1.1rem] border border-border bg-paper px-3 py-2 text-sm shadow-sm"
                        />
                        <textarea
                          rows={3}
                          value={photo.memoryNote}
                          onChange={(event) => updatePhoto(month, photo.id, { memoryNote: event.target.value })}
                          placeholder="Optional memory note"
                          className="w-full rounded-[1.1rem] border border-border bg-paper px-3 py-2 text-sm shadow-sm"
                        />
                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => updatePhoto(month, photo.id, { favorite: true })}
                            className={`rounded-full px-3 py-2 text-xs font-semibold ${
                              photo.favorite ? "bg-rose/18 text-ink" : "border border-border bg-paper text-ink"
                            }`}
                          >
                            {photo.favorite ? "Favorite photo" : "Mark favorite"}
                          </button>
                          <button
                            type="button"
                            onClick={() => removePhoto(month, photo.id)}
                            className="rounded-full border border-border bg-paper px-3 py-2 text-xs font-semibold text-ink"
                          >
                            Remove photo
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="mt-4 rounded-[1.45rem] border border-dashed border-border/80 bg-paper px-4 py-10 text-center text-sm leading-7 text-ink/62">
                  Add a favorite photo from this month.
                </div>
              )}
            </div>
          );
        })
      )}
    </div>
  );
}
