import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigationType } from 'react-router-dom';
import { Menu, SquareTerminal, X } from 'lucide-react';
import { CornerMenu } from '../navigation/CornerMenu';
import { ShellDialog } from '../ShellDialog';
import { StatusBoard } from '../widgets/StatusBoard';
import { Footer } from './Footer';

const isTyping = (target: EventTarget | null) =>
  target instanceof HTMLElement && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));

export const AppLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { pathname, hash } = useLocation();
  const navigationType = useNavigationType();
  const main = useRef<HTMLElement>(null);
  const lastPath = useRef(pathname);
  const [menuOpen, setMenuOpen] = useState(false);
  const [shellOpen, setShellOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
      const slash = e.key === '/' && !e.metaKey && !e.ctrlKey && !e.altKey && !isTyping(e.target);
      const commandK = e.key.toLowerCase() === 'k' && (e.metaKey || e.ctrlKey);
      if ((slash || commandK) && !document.querySelector('dialog[open]')) {
        e.preventDefault();
        setMenuOpen(false);
        setShellOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // A new page starts at the top, with focus on its content. Back and forward keep their scroll position.
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else if (lastPath.current !== pathname && navigationType !== 'POP') {
      window.scrollTo(0, 0);
      main.current?.focus({ preventScroll: true });
    }
    lastPath.current = pathname;
  }, [pathname, hash, navigationType]);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="background-grid" />

      <div className="site">
        <header className="site-side">
          <div className="mobile-bar">
            <Link to="/" className="mobile-brand" onClick={() => setMenuOpen(false)}>
              AEGIS
            </Link>
            <button type="button" aria-label="Open the terminal" onClick={() => setShellOpen(true)}>
              <SquareTerminal size={22} aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
              Menu
            </button>
          </div>

          <div id="site-menu" className={menuOpen ? 'side-content open' : 'side-content'}>
            <StatusBoard />
            <CornerMenu onNavigate={() => setMenuOpen(false)} />
            <button type="button" className="shell-trigger" onClick={() => setShellOpen(true)}>
              <kbd>/</kbd> Open terminal
            </button>
          </div>
        </header>

        <div className="site-main">
          <main id="main" ref={main} tabIndex={-1}>
            {children}
          </main>
          <Footer />
        </div>
      </div>

      {shellOpen && <ShellDialog onClose={() => setShellOpen(false)} />}
    </>
  );
};
