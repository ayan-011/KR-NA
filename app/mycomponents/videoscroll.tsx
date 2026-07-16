'use client';

import { useEffect, useRef, useState, useCallback } from 'react';

type VideoscrollProps = {
  /** Total number of extracted frames */
  frameCount?: number;
  /** Folder + filename prefix, e.g. "/frames/frame_" */
  basePath?: string;
  /** File extension of your extracted frames (no dot) */
  extension?: string;
  /** How many zero-padded digits the filenames use (frame_0001.webp -> 4) */
  padLength?: number;
  /** How many frames to load in parallel at a time */
  concurrency?: number;
  /** Total scrollable height driving the animation, e.g. "600vh" or "6000px" */
  scrollHeight?: string;
  /** Optional className for the outer wrapper */
  className?: string;

  /** Text (or any node) to overlay in the middle of the sequence, fading in then out */
  overlayText?: React.ReactNode;
  /** Optional className applied to the overlay text wrapper (for your own font/size/color) */
  overlayTextClassName?: string;
  /** Scroll progress (0-1) at which the text starts fading in */
  textFadeInStart?: number;
  /** Scroll progress (0-1) at which the text finishes fading in (fully opaque) */
  textFadeInEnd?: number;
  /** Scroll progress (0-1) at which the text starts fading out */
  textFadeOutStart?: number;
  /** Scroll progress (0-1) at which the text finishes fading out (fully transparent) */
  textFadeOutEnd?: number;
};

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

// smoothstep for a slightly gentler ease than linear interpolation
const smoothstep = (t: number) => t * t * (3 - 2 * t);

function Videoscroll({
  frameCount = 912,
  basePath = '/images/',
  extension = 'webp',
  padLength = 0,
  concurrency = 6,
  scrollHeight = '600vh',
  className,

  overlayText,
  overlayTextClassName,
  textFadeInStart = 0.12,
  textFadeInEnd = 0.45,
  textFadeOutStart = 0.65,
  textFadeOutEnd = 0.85,
}: VideoscrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  const imagesRef = useRef<HTMLImageElement[]>([]);
  const loadedRef = useRef<boolean[]>([]);
  const highestLoadedContiguous = useRef<number>(0); // for fallback drawing
  const lastDrawnIndex = useRef<number>(-1);
  const canvasSizeRef = useRef({ w: 0, h: 0 });
  const progressRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const scrollTickingRef = useRef(false);

  const [firstFrameReady, setFirstFrameReady] = useState(false);

  const getFrameUrl = useCallback(
    (index: number) => `${basePath}${String(index).padStart(padLength, '0')}.${extension}`,
    [basePath, padLength, extension]
  );

  // ---------- Prioritized, concurrency-limited preload ----------
  useEffect(() => {
    let cancelled = false;

    const imgs: HTMLImageElement[] = new Array(frameCount);
    const loaded: boolean[] = new Array(frameCount).fill(false);
    imagesRef.current = imgs;
    loadedRef.current = loaded;

    // Load order: frame 1 first (so we can render immediately), then the rest in order.
    // This keeps the initial paint fast without waiting on the whole set.
    const order = Array.from({ length: frameCount }, (_, i) => i + 1);

    let cursor = 0;
    const loadNext = () => {
      if (cancelled) return;
      if (cursor >= order.length) return;
      const frameNum = order[cursor++];
      const img = new Image();
      img.src = getFrameUrl(frameNum);

      const onDone = () => {
        if (cancelled) return;
        loaded[frameNum - 1] = true;

        if (frameNum === 1) setFirstFrameReady(true);

        // track the longest unbroken run from frame 1, used as a safe fallback
        // while later frames are still streaming in
        while (
          highestLoadedContiguous.current < frameCount &&
          loaded[highestLoadedContiguous.current]
        ) {
          highestLoadedContiguous.current += 1;
        }

        loadNext();
      };

      img.onload = onDone;
      img.onerror = onDone; // don't let one bad frame stall the whole sequence
      imgs[frameNum - 1] = img;
    };

    // Kick off `concurrency` parallel loaders. Frame 1 is requested first
    // because it's `order[0]`, so it wins the race for first paint.
    for (let i = 0; i < concurrency; i++) loadNext();

    return () => {
      cancelled = true;
    };
  }, [frameCount, concurrency, getFrameUrl]);

  // ---------- Canvas sizing (ResizeObserver instead of window resize) ----------
  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    const sticky = stickyRef.current;
    if (!canvas || !sticky) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cssW = sticky.clientWidth;
    const cssH = sticky.clientHeight;
    if (cssW === 0 || cssH === 0) return;

    canvas.width = cssW * dpr;
    canvas.height = cssH * dpr;
    canvas.style.width = `${cssW}px`;
    canvas.style.height = `${cssH}px`;

    canvasSizeRef.current = { w: cssW, h: cssH };

    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
    }

    lastDrawnIndex.current = -1; // force redraw at new size
  }, []);

  // ---------- Draw a single frame, cover-fit into the canvas ----------
  const drawFrame = useCallback((index: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!ctx) return;

    // If the requested frame isn't loaded yet, fall back to the nearest
    // frame we know is ready so the canvas never goes blank mid-scroll.
    let useIndex = index;
    if (!loadedRef.current[useIndex - 1]) {
      const fallback = highestLoadedContiguous.current;
      if (fallback <= 0) return; // nothing loaded yet at all
      useIndex = clamp(index, 1, fallback);
    }

    const img = imagesRef.current[useIndex - 1];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const { w: cssW, h: cssH } = canvasSizeRef.current;
    if (!cssW || !cssH) return;

    const imgW = img.naturalWidth;
    const imgH = img.naturalHeight;
    const containerRatio = cssW / cssH;
    const imgRatio = imgW / imgH;

    let drawW: number, drawH: number, offsetX: number, offsetY: number;

    if (imgRatio > containerRatio) {
      drawH = cssH;
      drawW = (imgW * drawH) / imgH;
      offsetX = (cssW - drawW) / 2;
      offsetY = 0;
    } else {
      drawW = cssW;
      drawH = (imgH * drawW) / imgW;
      offsetX = 0;
      offsetY = (cssH - drawH) / 2;
    }

    ctx.clearRect(0, 0, cssW, cssH);
    ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
  }, []);

  // ---------- Compute the overlay text's opacity for a given scroll progress ----------
  const getTextOpacity = useCallback(
    (progress: number) => {
      if (progress <= textFadeInStart || progress >= textFadeOutEnd) return 0;
      if (progress < textFadeInEnd) {
        const t = (progress - textFadeInStart) / Math.max(textFadeInEnd - textFadeInStart, 1e-6);
        return smoothstep(clamp(t, 0, 1));
      }
      if (progress <= textFadeOutStart) return 1;
      const t = (progress - textFadeOutStart) / Math.max(textFadeOutEnd - textFadeOutStart, 1e-6);
      return 1 - smoothstep(clamp(t, 0, 1));
    },
    [textFadeInStart, textFadeInEnd, textFadeOutStart, textFadeOutEnd]
  );

  // ---------- Setup canvas + observe size changes once first frame is ready ----------
  useEffect(() => {
    if (!firstFrameReady) return;
    resizeCanvas();
    drawFrame(1);

    const sticky = stickyRef.current;
    if (!sticky) return;

    const ro = new ResizeObserver(() => {
      resizeCanvas();
      drawFrame(clamp(Math.round(progressRef.current * (frameCount - 1)) + 1, 1, frameCount));
    });
    ro.observe(sticky);

    return () => ro.disconnect();
  }, [firstFrameReady, resizeCanvas, drawFrame, frameCount]);

  // ---------- Track scroll progress, batched to animation frames ----------
  useEffect(() => {
    if (!firstFrameReady) return;

    const updateProgress = () => {
      scrollTickingRef.current = false;
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const scrolled = -rect.top;

      const raw = total > 0 ? scrolled / total : 0;
      progressRef.current = clamp(raw, 0, 1);
    };

    const onScroll = () => {
      if (scrollTickingRef.current) return;
      scrollTickingRef.current = true;
      requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [firstFrameReady]);

  // ---------- rAF render loop, only redraws when the target frame actually changes ----------
  // Text opacity is written directly to the DOM node's style here (not React state)
  // so it updates every frame without triggering re-renders.
  useEffect(() => {
    if (!firstFrameReady) return;

    const loop = () => {
      const progress = progressRef.current;
      const frameIndex = clamp(Math.round(progress * (frameCount - 1)) + 1, 1, frameCount);

      if (frameIndex !== lastDrawnIndex.current) {
        drawFrame(frameIndex);
        lastDrawnIndex.current = frameIndex;
      }

      if (textRef.current) {
        textRef.current.style.opacity = String(getTextOpacity(progress));
      }

      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [firstFrameReady, frameCount, drawFrame, getTextOpacity]);

  return (
    <div ref={containerRef} className={className} style={{ height: scrollHeight, position: 'relative' }}>
      <div
        ref={stickyRef}
        style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          width: '100%',
          overflow: 'hidden',
        }}
      >
        <canvas
          ref={canvasRef}
          style={{ display: 'block', width: '100%', height: '100%' }}
        />

        {overlayText != null && (
          <div
            ref={textRef}
            className={overlayTextClassName}
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              padding: '0 1.5rem',
              pointerEvents: 'none',
              opacity: 0,
              willChange: 'opacity',
              color: '#061205cc',
              fontSize: 'clamp(1.5rem, 4vw, 3rem)',
              fontWeight: 600,
              textShadow: '0 2px 12px rgba(0,0,0,0.4)',
            }}
          >
            {overlayText}
          </div>
        )}
      </div>
    </div>
  );
}

export default Videoscroll;