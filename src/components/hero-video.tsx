"use client";

import { useEffect, useRef } from "react";

export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;

    if (!video) {
      return;
    }

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");

    const play = () => {
      void video.play().catch(() => {
        // Safari may still block autoplay in Low Power Mode or strict site settings.
      });
    };

    if (video.readyState >= 2) {
      play();
    } else {
      video.addEventListener("canplay", play, { once: true });
    }

    return () => video.removeEventListener("canplay", play);
  }, []);

  return (
    <video
      ref={videoRef}
      className="absolute inset-0 h-full w-full object-cover"
      autoPlay
      muted
      loop
      playsInline
      disablePictureInPicture
      controls={false}
      preload="auto"
      poster="/assets/hero-monstera.png"
      aria-label="Verdant plant store atmosphere video"
    >
      <source
        src="/assets/grok-video-92f7b9b4-2c18-4e88-a6be-c772409582dd.mp4"
        type="video/mp4"
      />
    </video>
  );
}
