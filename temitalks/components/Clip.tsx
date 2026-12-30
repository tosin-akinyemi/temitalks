"use client";
import { useRef, useState } from "react";

// A short video that plays silently on a loop; tap the button for sound.
export default function Clip({ src, poster, className = "" }: { src: string; poster?: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  function toggle() {
    const v = ref.current;
    if (!v) return;
    v.muted = !v.muted;
    if (!v.muted) { v.currentTime = 0; v.play(); }
    setMuted(v.muted);
  }
  return (
    <div className={`ph clip ${className}`.trim()}>
      <video ref={ref} src={src} poster={poster} autoPlay muted loop playsInline preload="metadata" />
      <button type="button" className="sound" onClick={toggle} aria-pressed={!muted}>
        {muted ? "Sound on" : "Sound off"}
      </button>
    </div>
  );
}
