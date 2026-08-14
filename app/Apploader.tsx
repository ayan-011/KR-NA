'use client';

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  ReactNode,
} from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const FRAME_COUNT = 173;
const getImageUrl = (index: number) => `/images/${index}.webp`;

type FrameSource = HTMLImageElement | ImageBitmap;

interface AppLoaderContextValue {
  images: FrameSource[];
  isLoaded: boolean;
}

const AppLoaderContext = createContext<AppLoaderContextValue>({
  images: [],
  isLoaded: false,
});

// Any component in your app can call this to get the preloaded frames
export const usePreloadedFrames = () => useContext(AppLoaderContext);

export default function AppLoader({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const imagesRef = useRef<FrameSource[]>([]);

  useEffect(() => {
    let cancelled = false;
    let loadedCount = 0;

    const loadOne = async (index: number): Promise<FrameSource> => {
      const res = await fetch(getImageUrl(index));
      const blob = await res.blob();
      if ('createImageBitmap' in window) {
        return await createImageBitmap(blob);
      }
      const url = URL.createObjectURL(blob);
      const img = new Image();
      img.src = url;
      await img.decode().catch(() => {});
      return img;
    };

    (async () => {
      const results: FrameSource[] = new Array(FRAME_COUNT);
      const BATCH_SIZE = 8;

      for (let start = 0; start < FRAME_COUNT; start += BATCH_SIZE) {
        if (cancelled) return;
        const batchIndices = Array.from(
          { length: Math.min(BATCH_SIZE, FRAME_COUNT - start) },
          (_, i) => start + i + 1
        );
        const batch = await Promise.all(batchIndices.map(loadOne));
        batch.forEach((img, i) => {
          results[batchIndices[i] - 1] = img;
        });
        loadedCount += batch.length;
        if (!cancelled) setProgress(loadedCount / FRAME_COUNT);
      }

      if (cancelled) return;
      imagesRef.current = results;
      setIsLoaded(true);
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  // Prevent scrolling on the site while the loader is up
  useEffect(() => {
    document.body.style.overflow = isLoaded ? '' : 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isLoaded]);

  return (
    <AppLoaderContext.Provider value={{ images: imagesRef.current, isLoaded }}>
      <AnimatePresence>
        {!isLoaded && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 9999,
              background: '#000',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              overflow: 'hidden',
            }}
          >
            <div className='overflow-hidden font-akira ' style={{ fontSize: '4em', marginBottom: 16 }}>  
              $ {Math.round(progress * 100)} 
            </div>
            <div
              style={{
                width: 200,
                height: 3,
                background: 'rgba(255,255,255,0.2)',
                borderRadius: 2,
                overflow: 'hidden',
              }}
            >
              <motion.div
                style={{ height: '100%', background: '#fff' }}
                animate={{ width: `${progress * 100}%` }}
                transition={{ duration: 0.2 }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Site content renders underneath immediately, but is hidden by the
          overlay above until isLoaded is true. This also means it's already
          mounted and ready the instant the loader fades out. */}
      {children}
    </AppLoaderContext.Provider>
  );
}