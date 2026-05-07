import { Menu, ShoppingBag } from 'lucide-react';
import { useCartStore } from '../store/cart';
import logo from '../assets/generated/noir-system-logo.png';

export function Nav() {
  const items = useCartStore((state) => state.items);
  const openCart = useCartStore((state) => state.openCart);
  const count = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-void/75 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-[1500px] items-center justify-between px-5 md:px-8">
        <a href="/#top" className="flex items-center gap-3">
          <img src={logo} alt="NOIR//SYSTEM" className="h-8 w-auto max-w-[160px] object-contain" />
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.24em] text-white/42 lg:inline">Drop 01</span>
        </a>
        <div className="hidden items-center gap-8 font-mono text-[11px] uppercase tracking-[0.24em] text-white/55 md:flex">
          <a className="transition hover:text-bone" href="/#drop">
            Drop
          </a>
          <a className="transition hover:text-bone" href="/#shop">
            Shop
          </a>
          <a className="transition hover:text-bone" href="/#lookbook">
            Lookbook
          </a>
          <a className="transition hover:text-bone" href="/#materials">
            Materials
          </a>
          <a className="transition hover:text-bone" href="/contact">
            Contact
          </a>
        </div>
        <div className="flex items-center gap-2">
          <button
            aria-label="Open cart"
            className="group relative grid h-10 w-10 place-items-center border border-white/10 bg-white/[0.03] text-bone transition hover:border-signal/60 hover:bg-signal/10"
            onClick={openCart}
          >
            <ShoppingBag size={18} />
            {count > 0 && (
              <span className="absolute -right-2 -top-2 grid h-5 min-w-5 place-items-center bg-signal px-1 font-mono text-[10px] font-bold text-black">
                {count}
              </span>
            )}
          </button>
          <button
            aria-label="Open menu"
            className="grid h-10 w-10 place-items-center border border-white/10 bg-white/[0.03] text-bone md:hidden"
          >
            <Menu size={18} />
          </button>
        </div>
      </nav>
    </header>
  );
}
