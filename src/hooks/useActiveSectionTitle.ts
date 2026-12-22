import { useEffect, useState, useRef } from 'react';

interface Section {
  id: string;
  label: string;
}

const SECTIONS: Section[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'skills', label: 'Skills' },
  { id: 'resume', label: 'Resume' },
  { id: 'services', label: 'Services' },
  { id: 'recommendations', label: 'Recommendations' },
  { id: 'contact', label: 'Contact' },
];

export function useActiveSectionTitle() {
  const [activeSection, setActiveSection] = useState('home');
  const [loadedElementsCount, setLoadedElementsCount] = useState(0);
  const activeSectionRef = useRef(activeSection);

  // Synchronize ref with the state so that the observer callback always reads the latest active section
  useEffect(() => {
    activeSectionRef.current = activeSection;
  }, [activeSection]);

  // Track dynamically loaded sections (due to React.lazy / Suspense)
  // Disconnects permanently once all sections are loaded to ensure zero runtime overhead!
  useEffect(() => {
    let timeoutId: number;
    let mutationObserver: MutationObserver | null = null;

    const checkElements = () => {
      const count = SECTIONS.filter(s => document.getElementById(s.id) !== null).length;
      setLoadedElementsCount(count);

      if (count === SECTIONS.length && mutationObserver) {
        mutationObserver.disconnect();
        mutationObserver = null;
      }
    };

    // Initial check
    checkElements();

    // Only set up observer if not all sections are loaded yet
    if (SECTIONS.filter(s => document.getElementById(s.id) !== null).length < SECTIONS.length) {
      mutationObserver = new MutationObserver(() => {
        // Debounce slightly to handle batch rendering updates
        window.clearTimeout(timeoutId);
        timeoutId = window.setTimeout(checkElements, 50);
      });
      mutationObserver.observe(document.body, { childList: true, subtree: true });
    }

    return () => {
      window.clearTimeout(timeoutId);
      if (mutationObserver) {
        mutationObserver.disconnect();
      }
    };
  }, []);

  useEffect(() => {
    let rAFId: number;
    let isAtBoundary = false;

    const handleScroll = () => {
      if (isAtBoundary) return;
      isAtBoundary = true;

      rAFId = window.requestAnimationFrame(() => {
        const isAtBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 90;
        const isAtTop = window.scrollY < 100;

        if (isAtTop) {
          setActiveSection('home');
        } else if (isAtBottom) {
          setActiveSection(SECTIONS[SECTIONS.length - 1].id);
        }
        isAtBoundary = false;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    const observerOptions = {
      root: null,
      // Focus band matching the general view height viewport with room for the sticky header
      rootMargin: '-100px 0px -20% 0px',
      // Multi-threshold to continuously monitor vertical coverage as sections scroll in/out
      threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0]
    };

    const sectionElements = SECTIONS
      .map(s => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null);

    // Persistent storage of visible heights within the viewport Focus Band to avoid layout re-flows
    const activeSectionHeights = new Map<string, number>();

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          activeSectionHeights.set(entry.target.id, entry.intersectionRect.height);
        } else {
          activeSectionHeights.delete(entry.target.id);
        }
      });

      // Quick boundary overrides to keep Navbar clean and perfectly synced at the extremes
      const isAtBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 100;
      const isAtTop = window.scrollY < 100;

      if (isAtTop) {
        setActiveSection('home');
        return;
      }

      if (isAtBottom) {
        setActiveSection(SECTIONS[SECTIONS.length - 1].id);
        return;
      }

      // Determine which section currently occupies the largest physical pixel area in the viewport
      let maxVisibleHeight = -1;
      let targetSectionId = '';

      activeSectionHeights.forEach((visibleHeight, id) => {
        if (visibleHeight > maxVisibleHeight) {
          maxVisibleHeight = visibleHeight;
          targetSectionId = id;
        }
      });

      if (targetSectionId && targetSectionId !== activeSectionRef.current) {
        setActiveSection(targetSectionId);
      }
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    sectionElements.forEach(el => observer.observe(el));

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.cancelAnimationFrame(rAFId);
      observer.disconnect();
    };
  }, [loadedElementsCount]);

  // Update the document title when the active section changes
  useEffect(() => {
    const currentSection = SECTIONS.find(s => s.id === activeSection);
    if (currentSection) {
      document.title = `Ahmed Mohamed - ${currentSection.label}`;
    } else {
      document.title = 'Ahmed Mohamed';
    }
  }, [activeSection]);

  return activeSection;
}
