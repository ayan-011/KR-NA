"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";
import Page1 from "./page1";
import Page2 from "./page2";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const SPLIT_BUFFER_VH = 150;

const Hero = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const leftBoxRef = useRef<HTMLDivElement>(null);
  const rightBoxRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null); // Page1 overlay on top of video

  const primaryVideoRef = useRef<HTMLVideoElement>(null);
  const ghostVideoRef = useRef<HTMLVideoElement>(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${window.innerHeight * (SPLIT_BUFFER_VH / 100)}`,
          scrub: 1,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
        defaults: { ease: "power2.inOut" },
      });

      if (prefersReducedMotion) {
        tl.to([leftBoxRef.current, rightBoxRef.current, overlayRef.current], {
          opacity: 0,
          duration: 1,
        });
      } else {
        tl
          .to({}, { duration: 0.15 })
          .to(leftBoxRef.current, { xPercent: -100, force3D: true, duration: 0.7 }, 0.15)
          .to(rightBoxRef.current, { xPercent: 100, force3D: true, duration: 0.7 }, 0.15)
          .to(
            [controlsRef.current, overlayRef.current],
            { opacity: 0, duration: 0.2, pointerEvents: "none" },
            0.15
          )
          .to({}, { duration: 0.15 });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const primary = primaryVideoRef.current;
    const ghost = ghostVideoRef.current;
    if (!primary || !ghost) return;

    let rafId: number;
    const syncLoop = () => {
      if (!primary.paused && !ghost.paused) {
        const diff = primary.currentTime - ghost.currentTime;
        const abs = Math.abs(diff);
        if (abs > 0.25) {
          ghost.currentTime = primary.currentTime;
          ghost.playbackRate = 1;
        } else if (abs > 0.04) {
          ghost.playbackRate = diff > 0 ? 1.03 : 0.97;
        } else {
          ghost.playbackRate = 1;
        }
      }
      rafId = requestAnimationFrame(syncLoop);
    };
    rafId = requestAnimationFrame(syncLoop);
    return () => cancelAnimationFrame(rafId);
  }, []);

  useEffect(() => {
    if (primaryVideoRef.current) primaryVideoRef.current.muted = isMuted;
  }, [isMuted]);

  const togglePlay = () => {
    const primary = primaryVideoRef.current;
    const ghost = ghostVideoRef.current;
    if (!primary || !ghost) return;

    if (isPlaying) {
      primary.pause();
      ghost.pause();
    } else {
      ghost.currentTime = primary.currentTime;
      primary.play();
      ghost.play();
    }
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => setIsMuted((m) => !m);

  return (
    <div className="main relative">
      {/* Hero — video + controls ONLY, normal flow (relative), GSAP handles the pin/spacer */}
      <section
        ref={sectionRef}
        className="relative z-20 h-screen w-full overflow-hidden"
      >
        <div className="absolute inset-0 flex h-full w-full">
          <div
            ref={leftBoxRef}
            className="relative h-full w-1/2 overflow-hidden will-change-transform"
            style={{ backfaceVisibility: "hidden" }}
          >
            <video
              ref={primaryVideoRef}
              src="/homevideo.mp4"
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              className="absolute left-0 top-0 h-full w-[200%] max-w-none object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/40" />
          </div>

          <div
            ref={rightBoxRef}
            className="relative h-full w-1/2 overflow-hidden will-change-transform"
            style={{ backfaceVisibility: "hidden" }}
          >
            <video
              ref={ghostVideoRef}
              src="/homevideo.mp4"
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              className="absolute right-0 top-0 h-full w-[200%] max-w-none object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/40" />
            <div
  ref={controlsRef}
  className="absolute bottom-6 right-6 z-50 flex items-center gap-3 pointer-events-auto"
>
  <button
    type="button"
    onClick={togglePlay}
    aria-label={isPlaying ? "Pause video" : "Play video"}
    className="group flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white shadow-[0_8px_32px_rgba(0,0,0,0.35)] backdrop-blur-xl transition-all duration-300 ease-out hover:scale-110 hover:bg-white/20 active:scale-95"
  >
    {isPlaying ? <Pause size={18} /> : <Play size={18} className="ml-0.5" />}
  </button>

  <button
    type="button"
    onClick={toggleMute}
    aria-label={isMuted ? "Unmute video" : "Mute video"}
    className="group flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white shadow-[0_8px_32px_rgba(0,0,0,0.35)] backdrop-blur-xl transition-all duration-300 ease-out hover:scale-110 hover:bg-white/20 active:scale-95"
  >
    {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
  </button>
</div>
          </div>
        </div>

        {/* Page1 as an overlay ON TOP of the video (title/logo/etc), fades with controls */}
        {/* <div
          ref={overlayRef}
          className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center"
        >
          <Page1 />
        </div> */}

         
      </section>

      {/* Next page — pulled up behind hero by exactly the pin buffer, so it's already
          sitting there and becomes visible as the video halves separate. Must match
          SPLIT_BUFFER_VH above. */}
      <div className="relative z-10 -mt-[145vh] bg-white">
        <Page1 />
      </div>
    </div>
  );
};

export default Hero;