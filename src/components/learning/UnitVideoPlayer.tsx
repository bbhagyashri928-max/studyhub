import React, { useEffect, useRef } from 'react';
import { useBackInterceptor } from '@/context/NavigationContext';

// Fallback map kept empty when unit videos are served from Cloud Notes & Videos
const UNIT_VIDEOS: Record<string, string> = {};

export function getUnitVideoUrl(unitId: string, cloudVideos?: Record<string, string>): string | undefined {
  return cloudVideos?.[unitId] || UNIT_VIDEOS[unitId];
}

export function hasUnitVideo(unitId: string, cloudVideos?: Record<string, string>): boolean {
  return Boolean(getUnitVideoUrl(unitId, cloudVideos));
}

interface UnitVideoPlayerProps {
  unitId: string;
  videoUrl?: string;
  onComplete: () => void;
}

export const UnitVideoPlayer: React.FC<UnitVideoPlayerProps> = ({ unitId, videoUrl, onComplete }) => {
  const src = videoUrl || UNIT_VIDEOS[unitId];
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
