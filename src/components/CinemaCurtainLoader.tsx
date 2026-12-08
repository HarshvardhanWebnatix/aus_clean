import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface CinemaCurtainLoaderProps {
  routeReady: boolean;
  onCurtainOpened?: () => void;
}

const CRITICAL_PRELOAD_ASSETS = [
  '/images/brand/logo.png',
  '/images/hero/hero-wheat-field.jpg',
  '/images/brand/hero-bag.png',
];

function preloadImage(src: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      if (typeof img.decode === 'function') {
        img.decode().then(resolve).catch(resolve);
      } else {
        resolve();
      }
    };
    img.onerror = () => resolve();
    img.src = src;
  });
}

export const CinemaCurtainLoader: React.FC<CinemaCurtainLoaderProps> = ({
  routeReady,
  onCurtainOpened,
}) => {
  const [progress, setProgress] = useState(12);
  const [stageCue, setStageCue] = useState('Loading catalog...');
  const [assetsReady, setAssetsReady] = useState(false);
  const [isLifting, setIsLifting] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const openedRef = useRef(false);

  const notifyOpened = () => {
    if (openedRef.current) return;
    openedRef.current = true;
    setIsDone(true);
    onCurtainOpened?.();
  };

  useEffect(() => {
    if (isDone) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isDone]);

  useEffect(() => {
    let cancelled = false;

    const loadEverything = async () => {
      let current = 20;
      const bump = (target: number, cue: string) => {
        if (cancelled) return;
        current = Math.max(current, target);
        setProgress(current);
        setStageCue(cue);
      };

      if (document.readyState !== 'complete') {
        await new Promise<void>((resolve) => {
          window.addEventListener('load', () => resolve(), { once: true });
          setTimeout(resolve, 3200);
        });
      }
      bump(50, 'Loading typography...');

      if (document.fonts && document.fonts.ready) {
        await Promise.race([
          document.fonts.ready,
          new Promise((r) => setTimeout(r, 1800)),
        ]);
      }
      bump(72, 'Preparing fresh packs...');

      let completed = 0;
      await Promise.race([
        Promise.all(
          CRITICAL_PRELOAD_ASSETS.map((src) =>
            preloadImage(src).then(() => {
              completed += 1;
              bump(
                72 + Math.round((completed / CRITICAL_PRELOAD_ASSETS.length) * 24),
                'Finalizing storefront...'
              );
            })
          )
        ),
        new Promise((r) => setTimeout(r, 2800)),
      ]);

      if (!cancelled) setAssetsReady(true);
    };

    loadEverything();

    const hardFailsafe = setTimeout(() => {
      if (!cancelled) setAssetsReady(true);
    }, 3800);

    return () => {
      cancelled = true;
      clearTimeout(hardFailsafe);
    };
  }, []);

  useEffect(() => {
    if (!assetsReady || !routeReady || isLifting || isDone) return;

    setProgress(100);
    setStageCue('Ready');

    const liftTimer = setTimeout(() => {
      setIsLifting(true);
      document.body.style.overflow = '';
    }, 240);

    return () => clearTimeout(liftTimer);
  }, [assetsReady, routeReady, isLifting, isDone]);

  useEffect(() => {
    if (isDone && !openedRef.current) {
      openedRef.current = true;
      onCurtainOpened?.();
    }
  }, [isDone, onCurtainOpened]);

  useEffect(() => {
    if (!isLifting) return;
    const t = setTimeout(() => {
      notifyOpened();
    }, 620);
    return () => clearTimeout(t);
  }, [isLifting]);

  if (isDone) return null;

  return (
    <AnimatePresence onExitComplete={notifyOpened}>
      {!isLifting && (
        <motion.div
          key="clean-brand-curtain"
          initial={{ y: '0%' }}
          animate={{ y: '0%' }}
          exit={{
            y: '-104%',
            transition: {
              duration: 0.72,
              ease: [0.76, 0, 0.24, 1],
            },
          }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-gradient-to-br from-[#018340] via-[#019549] to-[#00A14E] text-white select-none"
        >
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16, transition: { duration: 0.2 } }}
            transition={{ duration: 0.35 }}
            className="flex flex-col items-center text-center px-6 max-w-sm w-full"
          >
            <div className="bg-white rounded-2xl px-6 py-4 shadow-lg mb-6">
              <img
                src="/images/brand/logo.png"
                alt="Aus Pure Foods"
                className="h-14 w-auto object-contain"
              />
            </div>

            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E5F5EC]">
              Bayswater Mill · Melbourne & Sydney
            </p>

            <div className="w-full max-w-xs mt-5 space-y-2">
              <div className="flex items-center justify-between text-xs font-medium text-[#E5F5EC]">
                <span>{stageCue}</span>
                <span className="font-mono font-bold tabular-nums">{progress}%</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-white/25 overflow-hidden">
                <motion.div
                  initial={{ width: '0%' }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  className="h-full rounded-full bg-white"
                />
              </div>
            </div>
          </motion.div>

          <div className="absolute bottom-0 inset-x-0 h-1.5 bg-[#00A14E]" />
        </motion.div>
      )}
    </AnimatePresence>
  );
};
