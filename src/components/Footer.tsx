import { ArrowUpRight } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-carbon">
      <div className="mx-auto grid max-w-[1500px] gap-10 px-5 py-12 md:grid-cols-[1fr_.9fr] md:px-8">
        <div>
          <p className="font-mono text-sm font-semibold tracking-[0.34em] text-bone">NOIR//SYSTEM</p>
          <p className="mt-5 max-w-xl font-mono text-xs uppercase leading-6 tracking-[0.2em] text-white/40">
            root@noirsystem: drop_01 initialized / access limited / built for motion in hostile city weather
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          <form className="space-y-3">
            <label className="block font-mono text-[11px] uppercase tracking-[0.28em] text-white/45" htmlFor="email">
              Newsletter
            </label>
            <div className="flex border border-white/10 bg-void">
              <input
                id="email"
                type="email"
                placeholder="access@domain.com"
                className="min-w-0 flex-1 bg-transparent px-4 py-3 font-mono text-sm text-bone outline-none placeholder:text-white/25"
              />
              <button aria-label="Submit newsletter signup" className="grid w-12 place-items-center text-bone transition hover:text-signal">
                <ArrowUpRight size={18} />
              </button>
            </div>
          </form>
          <div className="flex items-end gap-5 font-mono text-[11px] uppercase tracking-[0.24em] text-white/42">
            <a className="transition hover:text-bone" href="https://instagram.com">
              Instagram
            </a>
            <a className="transition hover:text-bone" href="/#lookbook">
              Archive
            </a>
            <a className="transition hover:text-bone" href="/contact">
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
