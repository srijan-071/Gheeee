"use client";

import React, { forwardRef, useEffect, useImperativeHandle, useRef } from "react";

interface LazyAutoVideoProps {
  src: string;
  poster?: string;
  ariaLabel: string;
  muted?: boolean;
  loop?: boolean;
  className?: string;
}

/**
 * Defers offscreen video loading (`preload="none"`) until near the viewport via
 * IntersectionObserver, respecting prefers-reduced-motion to protect LCP and bandwidth.
 */
export const LazyAutoVideo = forwardRef<HTMLVideoElement, LazyAutoVideoProps>(
  function LazyAutoVideo(
    { src, poster, ariaLabel, muted = true, loop = true, className },
    forwardedRef
  ) {
    const innerRef = useRef<HTMLVideoElement | null>(null);

    useImperativeHandle(forwardedRef, () => innerRef.current as HTMLVideoElement);

    useEffect(() => {
      const el = innerRef.current;
      if (!el) return;

      const prefersReducedMotion =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
        return;
      }

      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              if (el.preload === "none") {
                el.preload = "metadata";
              }
              void el.play().catch(() => {
                // Ignore browser autoplay policies gracefully
              });
            } else {
              el.pause();
            }
          }
        },
        { rootMargin: "220px 0px" }
      );

      observer.observe(el);
      return () => observer.disconnect();
    }, []);

    return (
      <video
        ref={innerRef}
        src={src}
        poster={poster}
        muted={muted}
        loop={loop}
        playsInline
        preload="none"
        aria-label={ariaLabel}
        className={className}
      />
    );
  }
);
