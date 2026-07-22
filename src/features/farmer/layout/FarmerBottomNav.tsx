import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { FARMER_BOTTOM_NAV } from '../config/navigation';

export function FarmerBottomNav() {
  const location = useLocation();

  return (
    <nav className="fixed right-0 bottom-0 left-0 z-40 flex border-t border-subtle bg-base px-2 py-2 lg:hidden">
      {FARMER_BOTTOM_NAV.map((item) => {
        const active =
          location.pathname === item.href || location.pathname.startsWith(`${item.href}/`);
        return (
          <Link
            key={item.href}
            to={item.href}
            className={cn(
              'flex flex-1 flex-col items-center gap-0.5 rounded-lg py-2 text-[10px]',
              active ? 'text-emerald-600' : 'text-muted',
            )}
          >
            <item.icon className="h-5 w-5" />
            <span className="truncate">{item.label.split(' ')[0]}</span>
          </Link>
        );
      })}
    </nav>
  );
}
