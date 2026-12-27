import { useState } from 'react';
import { GithubLogo, List, X } from '@phosphor-icons/react';
import { GITHUB_REPO_URL, NAV_LINKS } from '../lib/site';
import { IconPicture } from './IconPicture';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="slab-nav">
      <div className="container slab-nav__inner">
        <a href="#" className="slab-nav__brand" aria-label="squircle home">
          <span className="squircle-clip block h-7 w-7 shrink-0">
            <IconPicture
              slug="01-nori"
              alt=""
              variant="bare"
              size={28}
              sizesAttr="28px"
              priority
              className="h-full w-full object-cover"
            />
          </span>
          <span className="slab-nav__wordmark">squircle</span>
        </a>

        <nav aria-label="Primary" className="slab-nav__links">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="slab-nav__link">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="slab-nav__actions">
          <a
            href={GITHUB_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--nav"
          >
            <GithubLogo size={16} weight="regular" aria-hidden="true" />
            <span>View on GitHub</span>
          </a>

          <button
            type="button"
            className="btn btn--icon slab-nav__menu-btn"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? (
              <X size={20} weight="bold" aria-hidden="true" />
            ) : (
              <List size={20} weight="bold" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <nav id="mobile-nav" aria-label="Mobile navigation" className="slab-nav__drawer">
          <div className="container slab-nav__drawer-list">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="slab-nav__drawer-link"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
