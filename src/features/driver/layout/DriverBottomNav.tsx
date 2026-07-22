import { Link, useLocation } from 'react-router-dom';
import { getDriverUnreadMessagesCount } from '@/data/mock/driver-messages';
import { DRIVER_BOTTOM_NAV } from '../config/navigation';
import { useDriverData } from '../context/DriverDataProvider';
import { cn } from '@/lib/utils';

export function DriverBottomNav() {
  const location = useLocation();
  const { availableCount } = useDriverData();
  const unreadMessages = getDriverUnreadMessagesCount();

  return (
    <nav className="fixed right-0 bottom-0 left-0 z-30 border-t border-subtle bg-base px-2 py-2 lg:hidden">
      <div className="flex justify-around">
        {DRIVER_BOTTOM_NAV.map((item) => {
          const active =
            location.pathname === item.href || location.pathname.startsWith(`${item.href}/`);
          const showDot =
            (item.badgeKey === 'available' && availableCount > 0) ||
            (item.badgeKey === 'messages' && unreadMessages > 0);
          return (
            <Link
              key={item.href}
              to={item.href}
              className={cn(
                'relative flex flex-col items-center gap-0.5 rounded-lg px-2 py-1 text-[10px]',
                active ? 'text-sky-600' : 'text-muted',
              )}
            >
              <item.icon className="h-5 w-5" />
              <span className="max-w-[4rem] truncate">{item.label}</span>
              {showDot && (
                <span className="absolute top-0 right-1 h-2 w-2 rounded-full bg-sky-500" />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
