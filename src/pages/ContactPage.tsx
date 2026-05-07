import { motion } from 'framer-motion';
import { ArrowLeft, Check, Mail, MapPin, MessageSquare, ShieldCheck, Sparkles } from 'lucide-react';
import { useState } from 'react';
import logo from '../assets/generated/noir-system-logo.png';

type ContactForm = {
  email: string;
  name: string;
  topic: string;
  message: string;
};

const initialForm: ContactForm = {
  email: '',
  name: '',
  topic: 'Drop access',
  message: '',
};

const navigateTo = (path: string) => {
  window.history.pushState({}, '', path);
  window.dispatchEvent(new PopStateEvent('popstate'));
};

export function ContactPage() {
  const [form, setForm] = useState<ContactForm>(initialForm);
  const [status, setStatus] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const update = (key: keyof ContactForm, value: string) => {
    setForm({ ...form, [key]: value });
    setStatus('');
  };

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!form.email.includes('@') || !form.name.trim() || !form.message.trim()) {
      setStatus('Complete name, valid email, and message fields.');
      return;
    }

    setSubmitted(true);
    setStatus('Transmission staged. Demo message stored locally for portfolio presentation.');
  };

  return (
    <main className="min-h-screen bg-void pt-16">
      <section className="relative overflow-hidden border-b border-white/10 bg-carbon px-5 py-14 md:px-8 md:py-20">
        <div className="absolute inset-0 bg-carbon-grid bg-[length:42px_42px] opacity-15" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_74%_20%,rgba(255,106,26,0.13),transparent_24rem)]" />
        <div className="relative mx-auto max-w-[1500px]">
          <button
            className="mb-8 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-white/48 transition hover:text-bone"
            onClick={() => navigateTo('/#top')}
          >
            <ArrowLeft size={15} />
            Back home
          </button>
          <div className="grid gap-8 lg:grid-cols-[1fr_.5fr] lg:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.32em] text-signal">Contact protocol</p>
              <h1 className="mt-4 max-w-5xl text-6xl font-black uppercase leading-[0.85] text-bone md:text-9xl">
                Open a secure channel
              </h1>
            </div>
            <div className="border border-white/10 bg-black/35 p-5 backdrop-blur">
              <img src={logo} alt="NOIR//SYSTEM" className="mb-5 h-12 w-auto object-contain" />
              <p className="font-mono text-[11px] uppercase leading-6 tracking-[0.18em] text-white/42">
                Drop access, wholesale inquiries, press pulls, sizing support, and technical garment questions.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1500px] gap-6 px-5 py-8 md:px-8 lg:grid-cols-[.82fr_1.18fr] lg:py-12">
        <aside className="space-y-4">
          {[
            [Mail, 'Support', 'support@noir-system.example'],
            [MessageSquare, 'Response window', 'Mon-Fri / 10:00-18:00 EST'],
            [MapPin, 'Operations', 'New York / Remote fulfillment'],
            [ShieldCheck, 'Privacy', 'Demo form does not transmit data'],
          ].map(([Icon, title, copy]) => {
            const ContactIcon = Icon as typeof Mail;
            return (
              <motion.div
                key={title as string}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                className="border border-white/10 bg-carbon p-5"
              >
                <ContactIcon className="mb-5 text-signal" size={20} />
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-signal">{title as string}</p>
                <p className="mt-3 font-mono text-sm uppercase leading-6 tracking-[0.14em] text-bone">{copy as string}</p>
              </motion.div>
            );
          })}
        </aside>

        <motion.form
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          className="border border-white/10 bg-carbon p-5 md:p-7"
          onSubmit={submit}
        >
          <div className="mb-8 flex items-start justify-between gap-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-signal">Message relay</p>
              <h2 className="mt-3 text-4xl font-black uppercase leading-none text-bone md:text-6xl">Request access</h2>
            </div>
            <div className="hidden h-12 w-12 place-items-center border border-white/10 bg-white/[0.03] text-signal sm:grid">
              {submitted ? <Check size={22} /> : <Sparkles size={22} />}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <ContactInput label="Name" value={form.name} onChange={(value) => update('name', value)} />
            <ContactInput label="Email" value={form.email} onChange={(value) => update('email', value)} />
            <label className="block md:col-span-2">
              <span className="mb-2 block font-mono text-[10px] uppercase tracking-[0.2em] text-white/38">Topic</span>
              <select
                className="h-12 w-full border border-white/10 bg-black/35 px-3 font-mono text-sm text-bone outline-none transition focus:border-signal/70"
                onChange={(event) => update('topic', event.target.value)}
                value={form.topic}
              >
                <option>Drop access</option>
                <option>Sizing support</option>
                <option>Wholesale</option>
                <option>Press / styling</option>
                <option>Technical garment question</option>
              </select>
            </label>
            <label className="block md:col-span-2">
              <span className="mb-2 block font-mono text-[10px] uppercase tracking-[0.2em] text-white/38">Message</span>
              <textarea
                className="min-h-44 w-full resize-y border border-white/10 bg-black/35 px-3 py-3 font-mono text-sm leading-6 text-bone outline-none transition placeholder:text-white/18 focus:border-signal/70"
                onChange={(event) => update('message', event.target.value)}
                placeholder="Tell us what you need."
                value={form.message}
              />
            </label>
          </div>

          {status && (
            <p className="mt-5 border border-white/10 bg-void p-4 font-mono text-[11px] uppercase leading-5 tracking-[0.12em] text-white/58">
              {status}
            </p>
          )}

          <button className="mt-6 w-full bg-bone px-5 py-5 font-mono text-xs font-bold uppercase tracking-[0.22em] text-black transition hover:bg-signal">
            {submitted ? 'Send another message' : 'Stage message'}
          </button>
        </motion.form>
      </section>
    </main>
  );
}

function ContactInput({
  label,
  onChange,
  value,
}: {
  label: string;
  onChange: (value: string) => void;
  value: string;
}) {
  return (
    <label className="block">
      <span className="mb-2 block font-mono text-[10px] uppercase tracking-[0.2em] text-white/38">{label}</span>
      <input
        className="h-12 w-full border border-white/10 bg-black/35 px-3 font-mono text-sm text-bone outline-none transition placeholder:text-white/18 focus:border-signal/70"
        onChange={(event) => onChange(event.target.value)}
        placeholder={label}
        value={value}
      />
    </label>
  );
}
