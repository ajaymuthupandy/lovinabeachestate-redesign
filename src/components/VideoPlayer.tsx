"use client";

import Image from "next/image";
import { useState } from "react";

export default function VideoPlayer({ id, poster }: { id: string; poster: string }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="video">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title="Discover Lovina Beach Estate"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <button className="video__poster" onClick={() => setPlaying(true)} aria-label="Watch the estate film">
          <Image src={poster} alt="" fill sizes="100vw" />
          <span className="video__play" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M8 5.5v13l11-6.5z" fill="currentColor" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}
