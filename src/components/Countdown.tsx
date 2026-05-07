import { motion } from 'framer-motion';
import { useCountdown } from '../hooks/useCountdown';

const pad = (value: number) => String(value).padStart(2, '0');

export function Countdown() {
  const remaining = useCountdown();
  const units = [
    ['DAYS', remaining.days],
    ['HRS', remaining.hours],
    ['MIN', remaining.minutes],
    ['SEC', remaining.seconds],
  ] as const;

  return (
    <section id="drop" className="border-y border-white/10 bg-carbon py-8">
      <div className="mx-auto grid max-w-[1500px] gap-6 px-5 md:grid-cols-[.8fr_1.2fr] md:px-8">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.32em] text-signal">Access opens in</p>
          <h2 className="mt-2 text-2xl font-semibold uppercase tracking-normal text-bone">Private drop window</h2>
        </div>
        <div className="grid grid-cols-4 gap-2 md:gap-4">
          {units.map(([label, value], index) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.7 }}
              transition={{ delay: index * 0.08 }}
              className="relative overflow-hidden border border-white/10 bg-void p-4 md:p-6"
            >
              <div className="absolute inset-x-0 top-0 h-px bg-signal/70" />
              <div className="glitch-text font-mono text-4xl font-bold text-bone md:text-7xl">
                {pad(value)}
              </div>
              <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.28em] text-white/42">{label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
