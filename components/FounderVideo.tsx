"use client";

import { useEffect, useRef } from "react";

function playFounderVideo(video: HTMLVideoElement) {
  void video.play().catch((error: unknown) => {
    if (error instanceof DOMException && error.name === "AbortError") return;
    if (error instanceof DOMException && error.name === "NotAllowedError") {
      console.warn(
        "The browser blocked founder video autoplay with sound. Playback can be started using the video controls.",
        error,
      );
      return;
    }
    console.error("Could not autoplay the founder video", error);
  });
}

export default function FounderVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (entry.isIntersecting) {
          playFounderVideo(video);
        } else {
          video.pause();
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(video);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, []);

  return (
    <video
      ref={videoRef}
      controls
      playsInline
      preload="metadata"
      src="/videos/founder_video.mp4"
      aria-label="A message from the Loom Craftz founder"
    >
      Your browser does not support the video element.
    </video>
  );
}
