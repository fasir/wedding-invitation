"use client";

import React, { useEffect, useRef, useState } from "react";

interface AudioPlayerProps {
  envelopeOpened: boolean;
}

export default function AudioPlayer({ envelopeOpened }: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    // If the envelope has just been opened, start playing music
    if (envelopeOpened && audioRef.current) {
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
          })
          .catch((err) => {
            console.log("Audio autoplay blocked by browser settings:", err);
          });
      }
    }
  }, [envelopeOpened]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch((err) => {
          console.error("Playback failed:", err);
        });
    }
  };

  return (
    <>
      <audio ref={audioRef} src="/audio/bg-music.mp3" loop />
      <button
        onClick={togglePlay}
        className={`music-disc ${isPlaying ? "playing" : ""}`}
        aria-label="Toggle background music"
      >
        <svg className="music-icon" viewBox="0 0 24 24" fill="currentColor">
          {isPlaying ? (
            // Music note icon
            <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
          ) : (
            // Muted/paused icon (music note with slash)
            <path d="M4.27 3L3 4.27l9 9v.28c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4v-1.18l7.82 7.82L21 20.73 4.27 3zM14 7h4V3h-6v4.18l2 2V7z" />
          )}
        </svg>
      </button>
    </>
  );
}
