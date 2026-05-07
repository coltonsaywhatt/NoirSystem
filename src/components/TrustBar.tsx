import { LockKeyhole, PackageCheck, RefreshCcw, Truck } from 'lucide-react';

const signals = [
  [LockKeyhole, 'Tokenized demo checkout'],
  [Truck, 'Insured urban courier'],
  [RefreshCcw, '14-day fit exchange'],
  [PackageCheck, 'Limited drop allocation'],
];

export function TrustBar() {
  return (
    <section className="border-y border-white/10 bg-void">
      <div className="mx-auto grid max-w-[1500px] grid-cols-2 gap-px bg-white/10 px-5 md:grid-cols-4 md:px-8">
        {signals.map(([Icon, label]) => {
          const SignalIcon = Icon as typeof LockKeyhole;
          return (
            <div key={label as string} className="flex min-h-20 items-center gap-3 bg-void px-3 py-4 md:px-5">
              <SignalIcon className="shrink-0 text-signal" size={17} />
              <span className="font-mono text-[10px] uppercase leading-5 tracking-[0.18em] text-white/48">{label as string}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
