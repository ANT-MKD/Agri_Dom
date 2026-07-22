import { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useSidebarCollapsed } from '@/hooks/useSidebarCollapsed';
import { cn } from '@/lib/utils';
import { useAuth } from '@/app/providers/useAuth';
import { useDriverData } from '../context/DriverDataProvider';
import { DriverDataProvider } from '../context/DriverDataProvider';
import { useDriverTrackingPublisher } from '@/features/tracking/hooks/useDriverTrackingPublisher';
import { MaintenanceBanner } from '@/components/shared/MaintenanceBanner';
import { DRIVER_NAV } from '../config/navigation';
import { DriverSidebar } from './DriverSidebar';
import { DriverHeader } from './DriverHeader';
import { DriverBottomNav } from './DriverBottomNav';

function MobileDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const location = useLocation();

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 lg:hidden"
            onClick={onClose}
          />
          <motion.aside
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            exit={{ x: -280 }}
            className="fixed top-0 left-0 z-50 flex h-full w-72 flex-col bg-void lg:hidden"
          >
            <div className="flex items-center justify-between border-b border-subtle p-4">
              <span className="font-display font-bold">Menu livreur</span>
              <button type="button" onClick={onClose}>
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto p-3">
              {DRIVER_NAV.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  onClick={onClose}
                  className={cn(
                    'mb-1 flex items-center gap-3 rounded-xl px-3 py-3 text-sm',
                    location.pathname.startsWith(item.href)
                      ? 'bg-sky-500/15 text-sky-600'
                      : 'text-secondary',
                  )}
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </Link>
              ))}
            </nav>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

function DriverTrackingBridge() {
  const { user } = useAuth();
  const { activeMission } = useDriverData();
  useDriverTrackingPublisher(activeMission, user?.displayName ?? 'Oumar Ba');
  return null;
}

export function DriverLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { collapsed, toggle } = useSidebarCollapsed('driver-sidebar-collapsed');

  return (
    <DriverDataProvider>
      <DriverTrackingBridge />
      <div className="min-h-screen bg-base">
        <DriverSidebar collapsed={collapsed} onToggleCollapse={toggle} />
        <MobileDrawer open={mobileOpen} onClose={() => setMobileOpen(false)} />

        <div
          className={cn(
            'transition-[padding-left] duration-300 ease-in-out',
            collapsed ? 'lg:pl-[4.5rem]' : 'lg:pl-60',
          )}
        >
          <MaintenanceBanner />
          <DriverHeader onMenuClick={() => setMobileOpen(true)} />
          <main className="px-4 py-6 pb-24 md:px-6 lg:pb-8">
            <Outlet />
          </main>
        </div>

        <DriverBottomNav />
      </div>
    </DriverDataProvider>
  );
}
