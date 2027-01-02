"use client";

import { useEffect, useRef, useState } from "react";
import { MUSIC_URL } from "../wedding/data";
import type { Translation } from "../wedding/types";

type Props = {
  t: Translation;
  startPlaying: boolean;
};

export default function MusicPlayer({ t, startPlaying }: Props) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!startPlaying) return;

    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.25;
    audio.muted = false;

    audio.play().catch((error) => {
      console.warn("Music playback could not start:", error);
    });
  }, [startPlaying]);

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio || failed) return;

    if (audio.paused) {
      audio.volume = 0.25;
      audio.muted = false;

      try {
        await audio.play();
      } catch (error) {
        console.warn("Unable to play music:", error);
      }
      return;
    }

    audio.muted = !audio.muted;
    setMuted(audio.muted);
  };

  return (
    <>
      <audio
        ref={audioRef}
        loop
        preload="auto"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onVolumeChange={(event) => setMuted(event.currentTarget.muted)}
        onError={() => {
          setFailed(true);
          setPlaying(false);
        }}
      >
        <source src={MUSIC_URL} type="audio/mp4" />
      </audio>

      <button
        type="button"
        className={`music-toggle ${playing && !muted ? "music-active" : ""}`}
        onClick={toggleMusic}
        aria-label={
          failed
            ? t.musicUnavailable
            : playing && !muted
              ? t.muteMusic
              : t.playMusic
        }
        title={
          failed
            ? t.musicUnavailable
            : playing && !muted
              ? t.muteMusic
              : t.playMusic
        }
        disabled={failed}
      >
        <span className="music-icon" aria-hidden="true">
          {playing && !muted ? "♫" : "♪"}
        </span>

        <span className="music-toggle-label">
          {failed
            ? t.musicUnavailable
            : playing && !muted
              ? t.muteMusic
              : t.playMusic}
        </span>
      </button>
    </>
  );
}
