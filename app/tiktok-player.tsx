"use client";

import { useRef, useState } from "react";

type TikTokPlayerProps = {
  videoId: string;
  title: string;
  description?: string;
  musicInfo?: string;
};

export default function TikTokPlayer({
  videoId,
  title,
  description = "1",
  musicInfo = "1"
}: TikTokPlayerProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isMuted, setIsMuted] = useState(true);

  function toggleVolume() {
    iframeRef.current?.contentWindow?.postMessage(
      {
        type: isMuted ? "unMute" : "mute",
        value: null,
        "x-tiktok-player": true
      },
      "*"
    );
    setIsMuted(!isMuted);
  }

  return (
    <div className="tiktok-player-shell">
      <iframe
        ref={iframeRef}
        src={`https://www.tiktok.com/player/v1/${videoId}?autoplay=1&muted=1&controls=0&description=${description}&music_info=${musicInfo}&loop=1`}
        title={title}
        allow="autoplay; fullscreen; encrypted-media"
        allowFullScreen
      />
      <button
        className="tiktok-volume-toggle"
        type="button"
        onClick={toggleVolume}
        aria-label={isMuted ? "Turn video sound on" : "Mute video"}
        title={isMuted ? "Turn sound on" : "Mute video"}
      >
        <span aria-hidden="true">{isMuted ? "🔇" : "🔊"}</span>
      </button>
    </div>
  );
}