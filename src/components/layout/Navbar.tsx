import { useEffect, useState } from 'react';
import { NavItem, SectionId } from '@/types';
import { CloseIcon, MenuIcon } from '@/components/common/Icons';
import { Logo } from '@/components/common/Logo';
import './Navbar.css';

const NAV_ITEMS: NavItem[] = [
  { id: 'hero', label: 'Hero' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'publications', label: 'Publications' },
  { id: 'testimonials', label: 'Testimonials' },
  { id: 'contact', label: 'Contact' },
];

const LIGHT_SECTIONS = new Set<SectionId>([
  'about',
  'experience',
  'publications',
  'contact',
]);

interface NavbarProps {
  activeSection: SectionId;
}

export function Navbar({ activeSection }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isLightTheme = LIGHT_SECTIONS.has(activeSection);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header
      className={`navbar ${isLightTheme ? 'section--light' : 'section--dark'} ${
        scrolled ? 'is-scrolled' : ''
      }`}
    >
      <div className="navbar__inner">
        <a
          href="#hero"
          className="navbar__brand"
          onClick={handleLinkClick}
          aria-label="Subham Saha — Back to top"
        >
          <Logo size={32} invert={isLightTheme} />
          <span className="navbar__brand-text">SUBHAM SAHA</span>
        </a>

        <nav className="navbar__links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`navbar__link ${
                activeSection === item.id ? 'is-active' : ''
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="navbar__toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {menuOpen ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
        </button>
      </div>

      {menuOpen && (
        <nav className="navbar__drawer" aria-label="Mobile navigation">
          {NAV_ITEMS.map((item, idx) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`navbar__drawer-link ${
                activeSection === item.id ? 'is-active' : ''
              }`}
              onClick={handleLinkClick}
            >
              <span className="navbar__drawer-index">
                0{idx + 1}
              </span>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
