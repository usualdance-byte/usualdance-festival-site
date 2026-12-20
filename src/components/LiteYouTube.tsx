"use client";

import { useState } from "react";

// Só carrega o player (e os cookies do YouTube) depois do clique.
export default function LiteYouTube({
  videoId,
  title,
  aspectClassName,
}: {
  videoId: string;
  title: string;
  aspectClassName: string;
}) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className={`relative overflow-hidden rounded-2xl bg-black ${aspectClassName}`}>
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Assistir: ${title}`}
          className="group absolute inset-0 h-full w-full"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/festival-foto-12.webp"
            alt=""
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime px-6 py-3 text-sm font-bold uppercase tracking-wide text-black transition group-hover:brightness-95">
            ▶ Assistir
          </span>
        </button>
      )}
    </div>
  );
}
