import { Link, useLocation } from 'react-router-dom';
import { RESTAURANT_BOTTOM_NAV } from '../config/navigation';
import { cn } from '@/lib/utils';

export function RestaurantBottomNav() {
  const location = useLocation();

  return (
    <nav className="fixed right-0 bottom-0 left-0 z-30 border-t border-subtle bg-base px-2 py-2 lg:hidden">
      <div className="flex justify-around">
        {RESTAURANT_BOTTOM_NAV.map((item) => {
          const active = location.pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              to={item.href}
              className={cn(
                'flex flex-col items-center gap-0.5 rounded-lg px-2 py-1 text-[10px]',
                active ? 'text-amber-600' : 'text-muted',
              )}
            >
              <item.icon className="h-5 w-5" />
              <span className="max-w-[4rem] truncate">{item.label.split(' ')[0]}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
