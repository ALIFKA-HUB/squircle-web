import { useEffect, useState } from 'react';
import { GithubLogo, Star } from '@phosphor-icons/react';
import { GITHUB_API_URL, GITHUB_REPO_URL, NAV_LINKS } from '../lib/site';
import { Z_INDEX } from '../lib/z-index';
import { IconPicture } from './IconPicture';

function formatStarCount(count: number): string {
  if (count >= 1000) {
    return `${(count / 1000).toFixed(count >= 10000 ? 0 : 1)}k`;
  }
  return String(count);
}

export function Navbar() {
  const [stars, setStars] = useState<number | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch(GITHUB_API_URL, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { stargazers_count?: unknown } | null) => {
        if (data && typeof data.stargazers_count === 'number' && data.stargazers_count > 0) {
          setStars(data.stargazers_count);
        }
      })
      .catch(() => {
        // Silently omit star count when offline or rate-limited.
      });
    return () => controller.abort();
  }, []);

  return (
    <header
      className="nav-surface sticky top-0 border-b border-white/[0.08]"
      style={{ zIndex: Z_INDEX.navbar }}
    >
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#"
          className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-lg text-[15px] font-semibold tracking-[-0.02em] text-[#F4F3EE]"
        >
          <span className="block h-6 w-6 shrink-0">
            <IconPicture
              slug="01-nori"
              alt=""
              variant="bare"
              size={24}
              sizesAttr="24px"
              priority
              className="h-6 w-6 object-contain"
            />
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span>squircle</span>
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#FF4F2B]"
              aria-hidden="true"
            />
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-[13.5px] font-medium text-[#8E8E93] transition-colors duration-150 hover:text-[#F4F3EE]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href={GITHUB_REPO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-white/[0.1] bg-[#121215] px-3 py-1.5 text-[13px] font-medium text-[#F4F3EE] transition-[background-color,border-color,transform] duration-150 hover:border-white/[0.2] hover:bg-[#1C1C21] active:scale-[0.98]"
        >
          <GithubLogo size={15} weight="regular" aria-hidden="true" />
          <span>View on GitHub</span>
          {stars !== null && (
            <span className="inline-flex items-center gap-1 border-l border-white/[0.12] pl-2 font-mono text-[12px] text-[#8E8E93] tabular-nums">
              <Star size={11} weight="fill" aria-hidden="true" />
              {formatStarCount(stars)}
            </span>
          )}
        </a>
      </div>
    </header>
  );
}
