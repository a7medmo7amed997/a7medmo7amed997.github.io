import { useEffect, RefObject } from 'react';

/**
 * Custom hook to automatically play/pause a background video based on its viewport visibility.
 * This saves browser layout resources, GPU cycles, and battery life when scrolling away from the hero section.
 *
 * @param videoRef React ref of the video element to control
 */
export function useVideoAutoPause(videoRef: RefObject<HTMLVideoElement | null>) {
  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

    const observerOptions: IntersectionObserverInit = {
      root: null, // Viewport
      threshold: 0, // Trigger as soon as the first/last pixel leaves/enters
    };

    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // Play video when visible
          videoElement.play().catch((error) => {
            // Chrome/Safari handle autoplay/play restrictions; ignore abort errors
            if (error.name !== 'AbortError') {
              console.warn('Video auto-play was prevented:', error);
            }
          });
        } else {
          // Pause video when scrolled out of view
          videoElement.pause();
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, observerOptions);
    observer.observe(videoElement);

    return () => {
      observer.unobserve(videoElement);
      observer.disconnect();
    };
  }, [videoRef]);
}
