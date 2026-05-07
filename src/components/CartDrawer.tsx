import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Minus, PackageCheck, Plus, ShieldCheck, Truck, X } from 'lucide-react';
import { useState } from 'react';
import { getItemKey, useCartStore } from '../store/cart';
import { formatCurrency } from '../utils/format';

const inventoryLeftByProduct: Record<string, number> = {
  'ns-shell-01': 18,
  'ns-cargo-02': 24,
  'ns-vest-03': 12,
  'ns-anorak-04': 16,
  'ns-hood-05': 32,
  'ns-pack-06': 21,
};

const navigateTo = (path: string) => {
  window.history.pushState({}, '', path);
  window.dispatchEvent(new PopStateEvent('popstate'));
};

export function CartDrawer() {
  const { items, isOpen, closeCart, increment, decrement, removeItem } = useCartStore();
  const [message, setMessage] = useState('');
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const goToCheckout = () => {
    if (!items.length) {
      setMessage('Add a product before starting checkout.');
      return;
    }

    closeCart();
    navigateTo('/checkout');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div className="fixed inset-0 z-50" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <button aria-label="Close cart overlay" className="absolute inset-0 bg-black/62 backdrop-blur-sm" onClick={closeCart} />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 270 }}
            className="absolute right-0 top-0 flex h-full w-full max-w-[520px] flex-col border-l border-white/10 bg-carbon shadow-panel"
          >
            <div className="flex items-center justify-between border-b border-white/10 p-5">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-signal">Cart protocol</p>
                <h2 className="mt-1 text-2xl font-black uppercase text-bone">Loadout</h2>
              </div>
              <button
                aria-label="Close cart"
                className="grid h-10 w-10 place-items-center border border-white/10 text-bone transition hover:border-signal/60"
                onClick={closeCart}
              >
                <X size={18} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5">
              {items.length === 0 ? (
                <div className="grid min-h-[320px] place-items-center border border-dashed border-white/15 p-8 text-center">
                  <div>
                    <PackageCheck className="mx-auto mb-4 text-white/35" size={32} />
                    <p className="font-mono text-sm uppercase tracking-[0.22em] text-white/42">No active loadout</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => {
                    const key = getItemKey(item);
                    const inventoryLeft = inventoryLeftByProduct[item.product.id] ?? 20;
                    return (
                      <motion.div
                        key={key}
                        layout
                        className="grid grid-cols-[92px_1fr] gap-4 border border-white/10 bg-white/[0.03] p-3"
                      >
                        <div
                          className="relative min-h-[116px] overflow-hidden bg-void"
                          style={
                            item.product.imageSrc
                              ? {
                                  backgroundImage: `url(${item.product.imageSrc})`,
                                  backgroundSize: '300% 200%',
                                  backgroundPosition: item.product.imagePosition ?? '50% 50%',
                                }
                              : { background: item.product.image }
                          }
                        >
                          {!item.product.imageSrc && <div className={`product-shape scale-[0.55] ${item.product.silhouette}`} />}
                          <span className="absolute bottom-2 left-2 bg-signal px-1.5 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-black">
                            {inventoryLeft} left
                          </span>
                        </div>
                        <div>
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <h3 className="font-semibold uppercase leading-tight text-bone">{item.product.name}</h3>
                              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white/42">
                                {item.size} / {item.color} / Reserved 08:00
                              </p>
                            </div>
                            <button
                              className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/38 transition hover:text-signal"
                              onClick={() => removeItem(key)}
                            >
                              Remove
                            </button>
                          </div>
                          <div className="mt-4 flex items-center justify-between">
                            <div className="flex border border-white/10">
                              <button
                                className="grid h-9 w-9 place-items-center text-bone transition hover:bg-white/10"
                                onClick={() => decrement(key)}
                              >
                                <Minus size={14} />
                              </button>
                              <span className="grid h-9 w-9 place-items-center border-x border-white/10 font-mono text-sm text-bone">
                                {item.quantity}
                              </span>
                              <button
                                className="grid h-9 w-9 place-items-center text-bone transition hover:bg-white/10"
                                onClick={() => increment(key)}
                              >
                                <Plus size={14} />
                              </button>
                            </div>
                            <p className="font-mono text-sm text-bone">{formatCurrency(item.product.price * item.quantity)}</p>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="border-t border-white/10 p-5">
              <div className="mb-4 grid grid-cols-3 gap-2">
                {[
                  [ShieldCheck, 'Secure demo'],
                  [Truck, 'Insured ship'],
                  [PackageCheck, `${itemCount || 0} units`],
                ].map(([Icon, label]) => {
                  const SignalIcon = Icon as typeof ShieldCheck;
                  return (
                    <div key={label as string} className="border border-white/10 bg-white/[0.03] p-3">
                      <SignalIcon className="mb-2 text-signal" size={15} />
                      <p className="font-mono text-[9px] uppercase leading-4 tracking-[0.14em] text-white/45">{label as string}</p>
                    </div>
                  );
                })}
              </div>

              <div className="mb-4 flex items-center justify-between border-t border-white/10 pt-4 font-mono text-sm uppercase tracking-[0.18em] text-bone">
                <span>Subtotal</span>
                <span>{formatCurrency(subtotal)}</span>
              </div>

              {message && (
                <p className="mb-4 border border-white/10 bg-void p-3 font-mono text-[11px] uppercase leading-5 tracking-[0.12em] text-white/58">
                  {message}
                </p>
              )}

              <button
                className="inline-flex w-full items-center justify-center gap-2 bg-bone px-5 py-4 font-mono text-xs font-bold uppercase tracking-[0.22em] text-black transition hover:bg-signal disabled:cursor-not-allowed disabled:opacity-50"
                disabled={!items.length}
                onClick={goToCheckout}
              >
                Checkout on full page
                <ArrowRight size={16} />
              </button>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
