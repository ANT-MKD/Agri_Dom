import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { PUBLIC_ROUTES } from '@/app/routes/paths';
import { APP_NAME } from '@/lib/constants';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/shared/ThemeToggle';
import { cn } from '@/lib/utils';

const NAV_LINKS = [
  { href: '#how-it-works', label: 'Comment ça marche' },
  { href: '#features', label: 'Fonctionnalités' },
  { href: '#ecosystem', label: 'Écosystème' },
  { href: '#pricing', label: 'Tarifs' },
  { href: '#faq', label: 'FAQ' },
];

export function LandingNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          'fixed top-0 right-0 left-0 z-50 h-16 transition-all duration-300',
          scrolled
            ? 'border-b border-subtle bg-base/95 shadow-sm backdrop-blur-md'
            : 'bg-transparent',
        )}
      >
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-6 lg:px-10">
          <Link to={PUBLIC_ROUTES.home} className="flex items-center gap-2">
            <span className="font-display text-lg font-bold text-primary">{APP_NAME}</span>
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-secondary transition-colors hover:text-primary"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <ThemeToggle />
            <Button variant="ghost" size="sm" asChild>
              <Link to={PUBLIC_ROUTES.login}>Se connecter</Link>
            </Button>
            <Button size="sm" asChild>
              <Link to={PUBLIC_ROUTES.register}>Commencer</Link>
            </Button>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-default bg-surface"
              onClick={() => setMobileOpen(true)}
              aria-label="Menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-base md:hidden"
          >
            <div className="flex items-center justify-between border-b border-subtle p-6">
              <span className="font-display font-bold">{APP_NAME}</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-default"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex flex-col gap-6 p-8">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-display text-2xl font-semibold text-primary"
                >
                  {link.label}
                </a>
              ))}
              <Button className="mt-4" asChild>
                <Link to={PUBLIC_ROUTES.register} onClick={() => setMobileOpen(false)}>
                  Commencer maintenant
                </Link>
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
