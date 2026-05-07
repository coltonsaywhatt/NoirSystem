import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import logo from '../assets/generated/noir-system-logo.png';

const bootLines = [
  'Mounting fabric index',
  'Syncing drop allocation',
  'Calibrating movement grid',
  'Loading NOIR//SYSTEM',
];

export function BootLoader({ enabled }: { enabled: boolean }) {
  const [visible, setVisible] = useState(() => enabled && sessionStorage.getItem('noir-loader-seen') !== 'true');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!enabled) {
      setVisible(false);
      return;
    }

    if (sessionStorage.getItem('noir-loader-seen') === 'true') {
      setVisible(false);
      return;
    }

    setVisible(true);
    setProgress(0);
    const start = performance.now();
    const duration = 1850;
    let raf = 0;

    const tick = (time: number) => {
      const elapsed = Math.min(time - start, duration);
      const eased = 1 - Math.pow(1 - elapsed / duration, 3);
      setProgress(Math.round(eased * 100));

      if (elapsed < duration) {
        raf = requestAnimationFrame(tick);
      } else {
        sessionStorage.setItem('noir-loader-seen', 'true');
        window.setTimeout(() => setVisible(false), 340);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [enabled]);

  const activeLine = Math.min(bootLines.length - 1, Math.floor((progress / 100) * bootLines.length));

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[80] grid place-items-center overflow-hidden bg-void"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: 'blur(12px)' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="absolute inset-0 bg-carbon-grid bg-[length:42px_42px] opacity-20" />
          <div className="absolute inset-0 bg-scanline bg-[length:100%_4px] opacity-[0.08]" />
          <motion.div
            className="absolute left-0 top-0 h-full w-px bg-signal/70"
            animate={{ x: ['0vw', '100vw'] }}
            transition={{ duration: 1.25, repeat: Infinity, ease: 'linear' }}
          />
          <div className="relative w-full max-w-3xl px-6">
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.65 }}
              className="border border-white/10 bg-black/45 p-5 shadow-panel backdrop-blur md:p-8"
            >
              <div className="mb-8 flex items-center justify-between gap-6">
                <img src={logo} alt="NOIR//SYSTEM" className="h-12 w-auto max-w-[220px] object-contain md:h-16 md:max-w-[320px]" />
                <div className="hidden font-mono text-[10px] uppercase leading-5 tracking-[0.22em] text-white/42 sm:block">
                  Boot seq
                  <br />
                  Field unit 01
                </div>
              </div>

              <div className="mb-5 flex items-end justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.32em] text-signal">System initializing</p>
                  <p className="mt-3 font-mono text-sm uppercase tracking-[0.18em] text-bone">{bootLines[activeLine]}</p>
                </div>
                <p className="font-mono text-4xl font-bold text-bone">{String(progress).padStart(2, '0')}</p>
              </div>

              <div className="h-3 border border-white/10 bg-void p-0.5">
                <motion.div className="h-full bg-signal shadow-signal" style={{ width: `${progress}%` }} />
              </div>

              <div className="mt-5 grid gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-white/36 sm:grid-cols-3">
                <span>StormShell checksum: ok</span>
                <span>Cart state: encrypted</span>
                <span>Drop access: limited</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
