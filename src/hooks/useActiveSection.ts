import { useEffect, useState } from 'react';
import { SectionId } from '@/types';

const SECTION_IDS: SectionId[] = [
  'hero',
  'about',
  'skills',
  'experience',
  'projects',
  'publications',
  'testimonials',
  'contact',
];

export function useActiveSection(): SectionId {
  const [active, setActive] = useState<SectionId>('hero');

  useEffect(() => {
    const handleScroll = () => {
      const scrollMarker = window.scrollY + window.innerHeight * 0.32;
      let current: SectionId = 'hero';

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollMarker) {
          current = id;
        }
      }

      setActive(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return active;
}
