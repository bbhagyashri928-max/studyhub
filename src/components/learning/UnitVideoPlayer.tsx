import React, { useEffect, useRef } from 'react';
import { useBackInterceptor } from '@/context/NavigationContext';

const UNIT_VIDEOS: Record<string, string> = {
  'c-unit-1': '/videos/unit1.mp4',
  'c-unit-2': '/videos/unit2.mp4',
  'c-unit-3': '/videos/unit3.mp4',
  'c-unit-4': '/videos/unit4.mp4',
  'c-unit-5': '/videos/unit5.mp4',
};

export function getUnitVideoUrl(unitId: string): string | undefined {
  return UNIT_VIDEOS[unitId];
}

export function hasUnitVideo(unitId: string): boolean {
  return Boolean(UNIT_VIDEOS[unitId]);
}

interface UnitVideoPlayerProps {
  unitId: string;
  onComplete: () => void;
}

export const UnitVideoPlayer: React.FC<UnitVideoPlayerProps> = ({ unitId, onComplete }) => {
  const src = UNIT_VIDEOS[unitId];
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const completedRef = useRef(false);

  // Block hardware/navigation back while compulsory unit video is playing
  useBackInterceptor(Boolean(src), () => {});

  const finishTransition = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    onComplete();
  };

  useEffect(() => {
    completedRef.current = false;
    const el = videoRef.current;
    if (!el || !src) return;

    let cancelled = false;
    const startPlayback = async () => {
      try {
        el.muted = false;
        await el.play();
      } catch {
        if (cancelled) return;
        try {
          el.muted = true;
          await el.play();
        } catch {
          // If autoplay is completely blocked by environment, avoid trapping the user
        }
      }
    };

    startPlayback();
    return () => {
      cancelled = true;
    };
  }, [unitId, src]);

  if (!src) return null;

  const handleVideoTap = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.muted) {
      el.muted = false;
    }
    if (el.paused) {
      el.play().catch(() => {});
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[100] bg-black flex items-center justify-center overflow-hidden"
    >
      <video
        ref={videoRef}
        key={src}
        src={src}
        autoPlay
        playsInline
        preload="auto"
        disablePictureInPicture
        controlsList="nodownload noplaybackrate nofullscreen"
        onClick={handleVideoTap}
        onEnded={finishTransition}
        onError={finishTransition}
        className="w-full h-full object-contain bg-black"
      />
    </div>
  );
};
