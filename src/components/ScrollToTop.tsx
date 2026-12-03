import { useEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

export const ScrollToTop = () => {
  const { key, pathname, hash } = useLocation();
  const navigationType = useNavigationType();
  const scrollPositions = useRef<Map<string, number>>(new Map());

  // Track scroll position for the active history entry
  useEffect(() => {
    const handleScroll = () => {
      scrollPositions.current.set(key, window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [key]);

  useEffect(() => {
    // Temporarily disable CSS smooth scrolling during route transitions so
    // back/forward restoration never animates from top to bottom.
    const html = document.documentElement;
    const prevScrollBehavior = html.style.scrollBehavior;

    if (navigationType === 'POP') {
      html.style.scrollBehavior = 'auto';
      const savedY = scrollPositions.current.get(key);
      if (savedY !== undefined) {
        window.scrollTo({ top: savedY, left: 0, behavior: 'instant' });
        requestAnimationFrame(() => {
          window.scrollTo({ top: savedY, left: 0, behavior: 'instant' });
          html.style.scrollBehavior = prevScrollBehavior;
        });
      } else {
        requestAnimationFrame(() => {
          html.style.scrollBehavior = prevScrollBehavior;
        });
      }
      return;
    }

    // If there is an anchor hash (e.g. /#services), scroll to it if element exists
    if (hash) {
      const element = document.querySelector(hash);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }

    // Otherwise jump instantly to top of page
    html.style.scrollBehavior = 'auto';
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    requestAnimationFrame(() => {
      html.style.scrollBehavior = prevScrollBehavior;
    });
  }, [key, pathname, hash, navigationType]);

  return null;
};
