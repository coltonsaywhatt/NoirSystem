import { ArrowUpRight, Crosshair } from 'lucide-react';
import { motion } from 'framer-motion';
import { lazy, Suspense } from 'react';
import { ProductVisual } from './ProductVisual';
import { products } from '../data/products';
import heroFabric from '../assets/generated/hero-fabric.png';

const HeroCanvas = lazy(() => import('./HeroCanvas').then((module) => ({ default: module.HeroCanvas })));

export function Hero() {
  return (
    <section id="top" className="relative min-h-screen overflow-hidden bg-void pt-16">
      <Suspense fallback={null}>
        <HeroCanvas />
      </Suspense>
      <img
        src={heroFabric}
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-[0.34] mix-blend-screen"
      />
      <div className="absolute inset-0 bg-carbon-grid bg-[length:48px_48px] opacity-[0.18]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_68%_38%,rgba(255,255,255,0.12),transparent_28%),radial-gradient(circle_at_24%_72%,rgba(255,106,26,0.12),transparent_24%)]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-void to-transparent" />

      <div className="relative mx-auto grid min-h-[calc(100vh-4rem)] max-w-[1500px] items-center gap-10 px-5 py-14 md:px-8 lg:grid-cols-[1.04fr_.96fr]">
        <div className="max-w-5xl">
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 inline-flex items-center gap-3 border border-white/10 bg-white/[0.03] px-3 py-2 font-mono text-[11px] uppercase tracking-[0.28em] text-white/55"
          >
            <Crosshair size={14} className="text-signal" />
            Drop 01 / Urban operations
          </motion.p>
          <motion.h1
            initial="hidden"
            animate="show"
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.08 } },
            }}
            className="max-w-5xl text-[clamp(4rem,11vw,12rem)] font-black uppercase leading-[0.78] tracking-normal text-bone"
          >
            {['Engineered', 'For', 'Movement'].map((word) => (
              <motion.span
                key={word}
                className="block"
                variants={{
                  hidden: { opacity: 0, y: 70, filter: 'blur(14px)' },
                  show: { opacity: 1, y: 0, filter: 'blur(0px)' },
                }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              >
                {word}
              </motion.span>
            ))}
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.48, duration: 0.7 }}
            className="mt-8 flex max-w-2xl flex-col gap-6 md:flex-row md:items-end md:justify-between"
          >
            <p className="max-w-lg text-lg leading-8 text-white/62 md:text-xl">
              Limited tactical apparel built for city environments.
            </p>
            <div className="flex flex-wrap gap-3">
              <a className="btn-primary" href="#shop">
                Shop Drop <ArrowUpRight size={17} />
              </a>
              <a className="btn-secondary" href="#lookbook">
                View Lookbook
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 80, scale: 0.96 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ delay: 0.22, duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
          className="relative hidden min-h-[690px] lg:block"
        >
          <div className="absolute right-0 top-1/2 h-[78vh] max-h-[780px] w-[82%] -translate-y-1/2 border border-white/10 bg-white/[0.025] p-4 shadow-panel">
            <ProductVisual
              gradient={products[0].image}
              silhouette={products[0].silhouette}
              src={products[0].imageSrc}
              imagePosition={products[0].imagePosition}
              className="h-full"
            />
          </div>
          <div className="absolute left-0 top-16 w-64 border border-white/10 bg-black/45 p-4 backdrop-blur">
            <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-signal">Material index</p>
            <p className="mt-4 font-mono text-xs leading-6 text-white/58">
              STORMSHELL_3L / BONDED_SEAM / MAG_CLOSURE / SIGNAL_TAPE
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
