import { motion } from 'framer-motion';
import { ArrowUpRight, Plus } from 'lucide-react';
import { useState } from 'react';
import { products } from '../data/products';
import type { Product } from '../types';
import { formatCurrency } from '../utils/format';
import { useCartStore } from '../store/cart';
import { ProductVisual } from './ProductVisual';
import { ProductModal } from './ProductModal';

export function ProductGrid() {
  const [selected, setSelected] = useState<Product | undefined>();
  const addItem = useCartStore((state) => state.addItem);
  const lastAddedId = useCartStore((state) => state.lastAddedId);

  return (
    <section id="shop" className="bg-void py-24 md:py-32">
      <div className="mx-auto max-w-[1500px] px-5 md:px-8">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.32em] text-signal">NOIR//SYSTEM drop 01</p>
            <h2 className="mt-3 max-w-4xl text-5xl font-black uppercase leading-[0.9] text-bone md:text-8xl">
              Limited field layers
            </h2>
          </div>
          <p className="max-w-md text-base leading-7 text-white/58">
            Matte black silhouettes tuned for weather, commute, and controlled storage.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {products.map((product, index) => (
            <motion.article
              key={product.id}
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: index * 0.05, duration: 0.65 }}
              className="group border border-white/10 bg-carbon transition duration-300 hover:-translate-y-1 hover:border-white/25 hover:shadow-panel"
            >
              <button className="block w-full text-left" onClick={() => setSelected(product)}>
                <ProductVisual
                  gradient={product.image}
                  silhouette={product.silhouette}
                  src={product.imageSrc}
                  imagePosition={product.imagePosition}
                  className="aspect-[4/4.7]"
                />
              </button>
              <div className="p-5">
                <div className="mb-4 flex flex-wrap gap-2">
                  {product.badges.map((badge) => (
                    <span key={badge} className="border border-white/10 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-white/48">
                      {badge}
                    </span>
                  ))}
                </div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-black uppercase leading-none text-bone">{product.name}</h3>
                    <p className="mt-2 text-sm text-white/48">{product.category}</p>
                  </div>
                  <p className="font-mono text-sm text-bone">{formatCurrency(product.price)}</p>
                </div>
                <ul className="mt-5 space-y-2 text-sm text-white/58">
                  {product.details.map((detail) => (
                    <li key={detail} className="flex items-center gap-2">
                      <span className="h-1 w-1 bg-signal" />
                      {detail}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 grid grid-cols-[1fr_auto] gap-2">
                  <button
                    className={`inline-flex items-center justify-center gap-2 border px-4 py-3 font-mono text-xs uppercase tracking-[0.18em] transition ${
                      lastAddedId === product.id
                        ? 'border-signal bg-signal/15 text-signal shadow-signal'
                        : 'border-white/10 bg-white/[0.03] text-bone hover:border-signal/60'
                    }`}
                    onClick={() => addItem(product, 'M', 'Black')}
                  >
                    <Plus size={15} />
                    Quick add
                  </button>
                  <button
                    aria-label={`Open ${product.name}`}
                    className="grid h-11 w-11 place-items-center border border-white/10 text-bone transition hover:border-white/40"
                    onClick={() => setSelected(product)}
                  >
                    <ArrowUpRight size={17} />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
      <ProductModal product={selected} onClose={() => setSelected(undefined)} />
    </section>
  );
}
