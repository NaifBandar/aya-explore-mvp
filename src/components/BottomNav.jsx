import { CircleUser, Grid2X2, Search, ShoppingBag, House } from 'lucide-react';

const navItems = [
  { icon: CircleUser, label: 'Profile' },
  { icon: Grid2X2, label: 'Collection' },
  { icon: Search, label: 'Explore', active: true },
  { icon: ShoppingBag, label: 'Cart' },
  { icon: House, label: 'Home' },
];

export function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-black border-t border-white/10">
      <div className="flex items-center justify-around h-12 max-w-md mx-auto">
        {navItems.map((item) => (
          <button
            key={item.label}
            className="flex items-center justify-center w-14 h-full transition-all"
          >
            <item.icon
              size={26}
              strokeWidth={item.active ? 2.5 : 1.5}
              className={item.active ? 'text-white' : 'text-white/60'}
            />
          </button>
        ))}
      </div>
      {/* Safe area padding for iPhone home indicator */}
      <div className="h-[env(safe-area-inset-bottom)] bg-black" />
    </nav>
  );
}
