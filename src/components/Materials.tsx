import { motion } from 'framer-motion';
import { Layers3, Magnet, PackageCheck, RadioTower } from 'lucide-react';

const materials = [
  {
    title: 'StormShell waterproof membrane',
    label: '20K / seam sealed',
    copy: 'Three-layer shell fabric blocks weather while keeping the hand feel quiet and matte.',
    Icon: Layers3,
  },
  {
    title: 'Magnetic utility closures',
    label: 'Fidlock / low profile',
    copy: 'One-hand access points lock cleanly without noisy tactical bulk.',
    Icon: Magnet,
  },
  {
    title: 'Modular cargo system',
    label: 'Rail mapped storage',
    copy: 'Removable pockets and sling-compatible anchor points adapt daily carry.',
    Icon: PackageCheck,
  },
  {
    title: 'Reflective signal tape',
    label: 'Subtle visibility',
    copy: 'Low-gloss hits stay hidden until light catches the garment in motion.',
    Icon: RadioTower,
  },
];

export function Materials() {
  return (
    <section id="materials" className="bg-void py-24 md:py-32">
      <div className="mx-auto max-w-[1500px] px-5 md:px-8">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.32em] text-signal">Technical index</p>
            <h2 className="mt-3 max-w-4xl text-5xl font-black uppercase leading-[0.9] text-bone md:text-8xl">
              Materials with intent
            </h2>
          </div>
          <div className="font-mono text-xs uppercase leading-6 tracking-[0.2em] text-white/42">
            FIELD_SPEC / WEATHER_CONTROL / STORAGE_LOGIC
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {materials.map(({ title, label, copy, Icon }, index) => (
            <motion.article
              key={title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ delay: index * 0.08 }}
              className="group relative min-h-[330px] overflow-hidden border border-white/10 bg-carbon p-6 transition hover:border-signal/55"
            >
              <div className="absolute inset-0 bg-carbon-grid bg-[length:26px_26px] opacity-15" />
              <div className="relative">
                <div className="mb-8 grid h-14 w-14 place-items-center border border-white/10 bg-white/[0.03] text-bone transition group-hover:border-signal/60 group-hover:text-signal">
                  <Icon size={24} />
                </div>
                <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-signal">{label}</p>
                <h3 className="mt-4 text-2xl font-black uppercase leading-none text-bone">{title}</h3>
                <p className="mt-5 text-sm leading-7 text-white/58">{copy}</p>
              </div>
              <div className="absolute bottom-5 left-6 right-6 h-px bg-white/10">
                <motion.div
                  className="h-px bg-signal"
                  initial={{ scaleX: 0, transformOrigin: 'left' }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + index * 0.08, duration: 0.8 }}
                />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
