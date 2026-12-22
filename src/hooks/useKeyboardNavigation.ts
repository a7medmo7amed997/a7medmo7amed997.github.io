import { useEffect } from 'react';

const SECTION_IDS = ['home', 'about', 'portfolio', 'skills', 'resume', 'services', 'recommendations', 'contact'];

/**
 * Optional section shortcuts: J jumps to the next section, K to the previous one.
 *
 * Arrow keys, Space and Page Up/Down are deliberately left to the browser.
 * Taking them over made Space unable to press a focused button and made a
 * single arrow press skip whole sections (Resume alone is over 3,000 px tall).
 */
export function useKeyboardNavigation() {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;

      const key = e.key.toLowerCase();
      if (key !== 'j' && key !== 'k') return;

      // Leave the keys alone while the user is typing or working in a control.
      const active = document.activeElement as HTMLElement | null;
      if (
        active &&
        (active.isContentEditable ||
          active.closest('input, textarea, select, [role="dialog"]'))
      ) {
        return;
      }

      // Positions come from getBoundingClientRect: offsetTop is relative to the
      // nearest positioned/transformed ancestor, which is 0 for most sections.
      // "rest" is where scrollIntoView leaves a section: the 120px
      // scroll-padding-top in index.css plus the section's own scroll-margin.
      const sections = SECTION_IDS.map((id) => document.getElementById(id))
        .filter((el): el is HTMLElement => el !== null)
        .map((el) => ({
          el,
          offset:
            el.getBoundingClientRect().top -
            (120 + (parseFloat(getComputedStyle(el).scrollMarginTop) || 0)),
        }));
      if (sections.length === 0) return;

      const target =
        key === 'j'
          ? sections.find((s) => s.offset > 40)
          : [...sections].reverse().find((s) => s.offset < -40);
      if (!target) return;

      e.preventDefault();
      target.el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);
}
