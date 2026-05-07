import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useState } from 'react';
import type { Product, ProductColor } from '../types';
import { ProductVisual } from './ProductVisual';
import { formatCurrency } from '../utils/format';
import { useCartStore } from '../store/cart';

const sizes = ['XS', 'S', 'M', 'L', 'XL'];
const colors: ProductColor[] = ['Black', 'Graphite', 'Olive'];

type ProductModalProps = {
  product?: Product;
  onClose: () => void;
};

export function ProductModal({ product, onClose }: ProductModalProps) {
  const [size, setSize] = useState('M');
  const [color, setColor] = useState<ProductColor>('Black');
  const addItem = useCartStore((state) => state.addItem);

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          className="fixed inset-0 z-50 grid place-items-center bg-black/72 px-4 py-6 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="grid max-h-[92vh] w-full max-w-6xl overflow-y-auto border border-white/12 bg-carbon shadow-panel lg:grid-cols-[1.08fr_.92fr]"
            initial={{ opacity: 0, y: 34, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ type: 'spring', damping: 28, stiffness: 260 }}
            onClick={(event) => event.stopPropagation()}
          >
            <ProductVisual
              gradient={product.image}
              silhouette={product.silhouette}
              src={product.imageSrc}
              imagePosition={product.imagePosition}
              className="min-h-[420px] lg:min-h-[720px]"
            />
            <div className="relative p-6 md:p-8">
              <button
                aria-label="Close product modal"
                onClick={onClose}
                className="absolute right-4 top-4 grid h-10 w-10 place-items-center border border-white/10 bg-white/[0.03] text-bone transition hover:border-signal/60"
              >
                <X size={18} />
              </button>
              <p className="font-mono text-[11px] uppercase tracking-[0.32em] text-signal">{product.category}</p>
              <h3 className="mt-4 max-w-md text-4xl font-black uppercase leading-none text-bone md:text-6xl">
                {product.name}
              </h3>
              <p className="mt-4 font-mono text-xl text-white/70">{formatCurrency(product.price)}</p>

              <div className="mt-8 space-y-6">
                <div>
                  <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.28em] text-white/42">Size</p>
                  <div className="grid grid-cols-5 gap-2">
                    {sizes.map((item) => (
                      <button
                        key={item}
                        className={`h-12 border font-mono text-sm transition ${
                          size === item
                            ? 'border-signal bg-signal text-black'
                            : 'border-white/10 bg-white/[0.03] text-bone hover:border-white/35'
                        }`}
                        onClick={() => setSize(item)}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.28em] text-white/42">Color</p>
                  <div className="flex flex-wrap gap-2">
                    {colors.map((item) => (
                      <button
                        key={item}
                        className={`flex items-center gap-2 border px-4 py-3 font-mono text-xs uppercase tracking-[0.16em] transition ${
                          color === item
                            ? 'border-bone bg-bone text-black'
                            : 'border-white/10 bg-white/[0.03] text-bone hover:border-white/35'
                        }`}
                        onClick={() => setColor(item)}
                      >
                        <span className={`h-3 w-3 ${item === 'Olive' ? 'bg-olive' : item === 'Graphite' ? 'bg-[#4a4f55]' : 'bg-black'} ring-1 ring-white/25`} />
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <button
                className="mt-8 w-full bg-bone px-6 py-5 font-mono text-xs font-bold uppercase tracking-[0.22em] text-black transition hover:bg-signal hover:shadow-signal active:scale-[0.99]"
                onClick={() => addItem(product, size, color)}
              >
                Add to cart
              </button>

              <div className="mt-8 border border-white/10">
                <div className="border-b border-white/10 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.28em] text-white/48">
                  Technical specs
                </div>
                <div className="divide-y divide-white/10">
                  {product.specs.map((spec) => (
                    <div key={spec} className="flex items-center justify-between gap-4 px-4 py-4 text-sm text-white/66">
                      <span>{spec}</span>
                      <span className="h-1.5 w-1.5 bg-signal" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
