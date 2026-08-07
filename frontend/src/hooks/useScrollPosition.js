import { useState, useEffect } from 'react';

/**
 * Returns the current window scroll Y position.
 * Used to make the Navbar go from transparent → blurred on scroll.
 */
export const useScrollPosition = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return scrollY;
};

export default useScrollPosition;
