import { motion } from 'framer-motion';
import lookbookSheet from '../assets/generated/lookbook-sheet.png';

const frames = [
  ['Transit shell / rain test', 'lg:col-span-7 lg:row-span-2', '18% 28%'],
  ['Cargo articulation map', 'lg:col-span-5', '76% 25%'],
  ['Night commute layer', 'lg:col-span-5', '30% 74%'],
  ['Packable weather system', 'lg:col-span-4', '76% 74%'],
  ['Signal tape calibration', 'lg:col-span-8', '50% 48%'],
];

export function Lookbook() {
  return (
    <section id="lookbook" className="bg-carbon py-24 md:py-32">
      <div className="mx-auto max-w-[1500px] px-5 md:px-8">
        <div className="mb-12 grid gap-6 md:grid-cols-[1fr_.7fr] md:items-end">
          <h2 className="text-5xl font-black uppercase leading-[0.9] text-bone md:text-8xl">Urban field editorial</h2>
          <p className="text-base leading-7 text-white/58">
            Asymmetric compositions, matte fabrics, and low light utility details photographed as a functional wardrobe system.
          </p>
        </div>
        <div className="grid auto-rows-[260px] grid-cols-1 gap-4 lg:grid-cols-12">
          {frames.map(([caption, span, position], index) => (
            <motion.div
              key={caption}
              initial={{ opacity: 0, y: 45 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: index * 0.06, duration: 0.7 }}
              className={`group relative overflow-hidden border border-white/10 bg-carbon ${span}`}
            >
              <img
                src={lookbookSheet}
                alt=""
                className="absolute inset-0 h-full w-full object-cover opacity-90 transition duration-500 group-hover:scale-105"
                style={{ objectPosition: position }}
              />
              <div className="absolute inset-0 bg-carbon-grid bg-[length:34px_34px] opacity-20 transition group-hover:opacity-35" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_45%_38%,rgba(255,255,255,0.22),transparent_24%)] opacity-80" />
              <div className="absolute bottom-0 left-0 right-0 translate-y-5 border-t border-white/10 bg-black/45 p-4 opacity-0 backdrop-blur transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-bone">{caption}</p>
              </div>
              <div className="absolute right-4 top-4 h-2 w-16 bg-signal" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
