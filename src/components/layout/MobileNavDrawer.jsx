import { useEffect, useRef, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

export default function MobileNavDrawer({ links = [], ctaHref = '#contact', email = '' }) {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusableSelector =
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';
    const focusables = dialogRef.current
      ? Array.from(dialogRef.current.querySelectorAll(focusableSelector))
      : [];

    if (focusables.length > 0) {
      focusables[0].focus();
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setIsOpen(false);
        triggerRef.current?.focus();
        return;
      }

      if (event.key === 'Tab' && focusables.length > 0) {
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <div className="lg:hidden">
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls="mobile-editorial-menu"
        aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
        onClick={() => setIsOpen((prev) => !prev)}
        className="inline-flex h-11 items-center gap-2.5 rounded-none border border-ink bg-canvas px-4 text-sm font-bold uppercase tracking-[0.07em] text-ink transition-colors hover:bg-ink hover:text-canvas"
      >
        <span>Menu</span>
        {isOpen ? <X size={20} strokeWidth={2.25} /> : <Menu size={20} strokeWidth={2.25} />}
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-ink/35"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              closeMenu();
              triggerRef.current?.focus();
            }
          }}
        >
          <div
            ref={dialogRef}
            id="mobile-editorial-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="ml-auto flex h-dvh w-full max-w-sm flex-col justify-between rounded-none border-l border-ink bg-canvas p-6 text-ink"
          >
            <div>
              <div className="flex items-center justify-between border-b border-ink pb-4">
                <span className="text-sm font-bold uppercase tracking-[0.07em]">
                  Menu
                </span>
                <button
                  type="button"
                  onClick={() => {
                    closeMenu();
                    triggerRef.current?.focus();
                  }}
                  aria-label="Close navigation menu"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-none border border-ink text-ink transition-colors hover:bg-ink hover:text-canvas"
                >
                  <X size={20} strokeWidth={2.25} />
                </button>
              </div>

              <nav aria-label="Mobile navigation" className="mt-6">
                <ul className="m-0 divide-y divide-ink/25 border-b border-ink/25 list-none p-0">
                  {links.map((link, index) => (
                    <li key={link.label}>
                      <a
                        href={link.resolvedHref}
                        onClick={closeMenu}
                        className="group flex items-baseline justify-between py-4 text-ink no-underline transition-colors hover:text-accent"
                      >
                        <span className="flex items-baseline gap-3">
                          <span className="text-sm font-bold text-accent tabular-nums">
                            0{index + 1}
                          </span>
                          <span className="text-2xl font-bold uppercase tracking-[-0.02em]">
                            {link.label}
                          </span>
                        </span>
                        <ArrowUpRight
                          size={20}
                          strokeWidth={2.25}
                          className="text-ink transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            <div className="space-y-4 border-t border-ink pt-5">
              {email && (
                <div>
                  <a
                    href={`mailto:${email}`}
                    className="inline-block text-sm font-bold underline underline-offset-4 hover:text-accent"
                  >
                    {email}
                  </a>
                </div>
              )}

              <a
                href={ctaHref}
                onClick={closeMenu}
                className="flex w-full items-center justify-between rounded-none bg-ink px-5 py-4 text-sm font-bold uppercase tracking-[0.08em] text-canvas transition-colors hover:bg-accent"
              >
                <span>Let's Talk</span>
                <span aria-hidden="true" className="text-base">↗</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
