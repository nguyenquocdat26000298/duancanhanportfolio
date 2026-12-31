import { useEffect, useRef, useState } from 'react';
import { HERO_TECH_IMAGE } from '../data/films';

interface AmbientBackdropProps {
  customVideoUrl: string | null;
  isPaused: boolean;
}

/**
 * Full-bleed burgundy topographic & optical-data motion backdrop.
 * Renders a user-selected looping video when provided, otherwise pairs the
 * milled burgundy elevation plate with slow drift and subtle analytical
 * hairline waveforms on canvas — zero blobs, radial gradients, or overlays.
 */
export function AmbientBackdrop({
  customVideoUrl,
  isPaused,
}: AmbientBackdropProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !customVideoUrl) return;
    if (isPaused) {
      video.pause();
    } else {
      video.play().catch(() => {
        // Autoplay may be deferred by browser policy until user interaction.
      });
    }
  }, [customVideoUrl, isPaused]);

  useEffect(() => {
    if (customVideoUrl) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let rafId = 0;
    let lastFrameTime = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = Math.max(1, Math.floor(window.innerWidth));
      height = Math.max(1, Math.floor(window.innerHeight));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const draw = (timeMs: number) => {
      if (timeMs - lastFrameTime >= 40) {
        lastFrameTime = timeMs;
        const t = timeMs * 0.00055;
        ctx.clearRect(0, 0, width, height);

        // Two ultra-subtle analytical time-series curves near lower horizon
        const curves = [
          { base: 0.78, amp: 14, freq: 2.2, phase: 0, alpha: 0.11 },
          { base: 0.84, amp: 9, freq: 3.1, phase: 1.4, alpha: 0.065 },
        ];

        for (let c = 0; c < curves.length; c++) {
          const curve = curves[c];
          ctx.strokeStyle = `rgba(245, 236, 224, ${curve.alpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath();

          const steps = 64;
          for (let i = 0; i <= steps; i++) {
            const nx = i / steps;
            const x = nx * width;
            const y =
              height * curve.base +
              Math.sin(nx * Math.PI * curve.freq + t + curve.phase) * curve.amp +
              Math.cos(nx * Math.PI * 1.4 - t * 0.7 + curve.phase) *
                (curve.amp * 0.45);
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();

          // Subtle moving coordinate marker along curve
          const probeNx = (t * 0.08 + c * 0.35) % 1;
          const px = probeNx * width;
          const py =
            height * curve.base +
            Math.sin(probeNx * Math.PI * curve.freq + t + curve.phase) *
              curve.amp +
            Math.cos(probeNx * Math.PI * 1.4 - t * 0.7 + curve.phase) *
              (curve.amp * 0.45);

          ctx.fillStyle = `rgba(245, 236, 224, ${(curve.alpha * 2.2).toFixed(
            3
          )})`;
          ctx.beginPath();
          ctx.arc(px, py, 2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!isPaused && !prefersReducedMotion) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    draw(performance.now());
    if (!isPaused && !prefersReducedMotion) {
      rafId = window.requestAnimationFrame(draw);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [customVideoUrl, isPaused]);

  return (
    <div
      className="absolute inset-0 overflow-hidden bg-[#24060d]"
      aria-hidden="true"
    >
      {customVideoUrl ? (
        <video
          ref={videoRef}
          src={customVideoUrl}
          className="h-full w-full object-cover"
          autoPlay
          loop
          muted
          playsInline
        />
      ) : (
        <>
          {!imageFailed ? (
            <img
              src={HERO_TECH_IMAGE}
              alt=""
              referrerPolicy="no-referrer"
              onError={() => setImageFailed(true)}
              className={`h-full w-full object-cover object-center animate-cinema-drift ${
                isPaused ? 'cinema-paused' : ''
              }`}
            />
          ) : (
            <div className="h-full w-full bg-[#330b15]" />
          )}
          <canvas
            ref={canvasRef}
            className="pointer-events-none absolute inset-0 h-full w-full"
          />
        </>
      )}
    </div>
  );
}
