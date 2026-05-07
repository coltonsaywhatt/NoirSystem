import { motion } from 'framer-motion';
import {
  ArrowLeft,
  BadgeCheck,
  Check,
  CreditCard,
  LockKeyhole,
  PackageCheck,
  ShieldCheck,
  Smartphone,
  Truck,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { getItemKey, useCartStore } from '../store/cart';
import { formatCurrency } from '../utils/format';

type PaymentMode = 'card' | 'apple' | 'google' | 'klarna';

type CheckoutForm = {
  email: string;
  name: string;
  address: string;
  city: string;
  region: string;
  postal: string;
  paymentMode: PaymentMode;
};

type Receipt = {
  email: string;
  estimatedWindow: string;
  orderId: string;
  paymentMode: PaymentMode;
  total: number;
};

const initialForm: CheckoutForm = {
  email: '',
  name: '',
  address: '',
  city: '',
  region: '',
  postal: '',
  paymentMode: 'card',
};

const paymentLabels: Record<PaymentMode, string> = {
  card: 'Demo card',
  apple: 'Apple Pay demo',
  google: 'Google Pay demo',
  klarna: 'Pay later demo',
};

const inventoryLeftByProduct: Record<string, number> = {
  'ns-shell-01': 18,
  'ns-cargo-02': 24,
  'ns-vest-03': 12,
  'ns-anorak-04': 16,
  'ns-hood-05': 32,
  'ns-pack-06': 21,
};

const makeOrderId = () => `NS-${Math.random().toString(36).slice(2, 6).toUpperCase()}-${Date.now().toString().slice(-5)}`;

const navigateTo = (path: string) => {
  window.history.pushState({}, '', path);
  window.dispatchEvent(new PopStateEvent('popstate'));
};

export function CheckoutPage() {
  const { items, clearCart, openCart } = useCartStore();
  const [form, setForm] = useState<CheckoutForm>(initialForm);
  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState('');
  const [message, setMessage] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [receipt, setReceipt] = useState<Receipt | null>(null);

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const discount = appliedPromo === 'NOIR10' ? Math.round(subtotal * 0.1) : 0;
  const insuredShipping = subtotal > 0 ? 22 : 0;
  const tax = Math.round((subtotal - discount) * 0.08875);
  const total = subtotal - discount + insuredShipping + tax;

  const estimatedWindow = useMemo(() => {
    const start = new Date();
    start.setDate(start.getDate() + 3);
    const end = new Date();
    end.setDate(end.getDate() + 6);
    return `${start.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - ${end.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    })}`;
  }, []);

  const applyPromo = () => {
    const normalized = promoCode.trim().toUpperCase();
    if (normalized === 'NOIR10') {
      setAppliedPromo(normalized);
      setMessage('Access code accepted. 10% private drop credit applied.');
      return;
    }

    setAppliedPromo('');
    setMessage('Use demo code NOIR10 to showcase promotion logic.');
  };

  const validateCheckout = () => {
    if (!items.length) {
      setMessage('Your cart is empty. Return to the drop and add a product first.');
      return false;
    }

    const required: Array<keyof CheckoutForm> = ['email', 'name', 'address', 'city', 'region', 'postal'];
    const missing = required.filter((key) => !form[key].trim());
    if (missing.length) {
      setMessage('Complete contact and delivery fields to place the demo order.');
      return false;
    }

    if (!form.email.includes('@')) {
      setMessage('Enter a valid email format for the demo receipt.');
      return false;
    }

    return true;
  };

  const placeDemoOrder = () => {
    if (!validateCheckout()) return;

    setIsProcessing(true);
    setMessage('Authorizing encrypted demo checkout...');

    window.setTimeout(() => {
      setReceipt({
        email: form.email,
        estimatedWindow,
        orderId: makeOrderId(),
        paymentMode: form.paymentMode,
        total,
      });
      setIsProcessing(false);
      setMessage('');
      clearCart();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1200);
  };

  if (receipt) {
    return <ReceiptView receipt={receipt} />;
  }

  return (
    <main className="min-h-screen bg-void pt-16">
      <section className="relative overflow-hidden border-b border-white/10 bg-carbon px-5 py-14 md:px-8 md:py-20">
        <div className="absolute inset-0 bg-carbon-grid bg-[length:42px_42px] opacity-15" />
        <div className="relative mx-auto max-w-[1500px]">
          <button
            className="mb-8 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-white/48 transition hover:text-bone"
            onClick={() => navigateTo('/#shop')}
          >
            <ArrowLeft size={15} />
            Back to drop
          </button>
          <div className="grid gap-8 lg:grid-cols-[1fr_.52fr] lg:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.32em] text-signal">Dedicated checkout</p>
              <h1 className="mt-4 max-w-5xl text-6xl font-black uppercase leading-[0.85] text-bone md:text-9xl">
                Secure drop allocation
              </h1>
            </div>
            <p className="max-w-xl text-base leading-8 text-white/58">
              A full-page demo checkout for portfolio presentation: customer details, shipping promise, promotion logic, payment rail,
              fake authorization, and receipt generation.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1500px] gap-6 px-5 py-8 md:px-8 lg:grid-cols-[1fr_480px] lg:py-12">
        <div className="space-y-6">
          <CheckoutProgress />
          <CheckoutFormPanel form={form} isProcessing={isProcessing} setForm={setForm} />
          <BusinessPanel estimatedWindow={estimatedWindow} />
        </div>

        <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          <OrderSummary onOpenCart={openCart} />
          <PromoPanel
            appliedPromo={appliedPromo}
            applyPromo={applyPromo}
            promoCode={promoCode}
            setPromoCode={setPromoCode}
          />
          <Totals discount={discount} shipping={insuredShipping} subtotal={subtotal} tax={tax} total={total} />

          {message && (
            <p className="border border-white/10 bg-carbon p-4 font-mono text-[11px] uppercase leading-5 tracking-[0.12em] text-white/58">
              {message}
            </p>
          )}

          <button
            className="inline-flex w-full items-center justify-center gap-2 bg-bone px-5 py-5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-black transition hover:bg-signal disabled:cursor-not-allowed disabled:opacity-50"
            disabled={isProcessing || !items.length}
            onClick={placeDemoOrder}
          >
            <LockKeyhole size={16} />
            {isProcessing ? 'Processing order...' : `Place demo order ${formatCurrency(total)}`}
          </button>
          <p className="font-mono text-[10px] uppercase leading-5 tracking-[0.16em] text-white/34">
            Demo checkout only. No data is transmitted and no payment is charged.
          </p>
        </aside>
      </section>
    </main>
  );
}

function CheckoutProgress() {
  return (
    <div className="grid grid-cols-3 gap-2 font-mono text-[10px] uppercase tracking-[0.18em]">
      {['Cart locked', 'Delivery', 'Demo payment'].map((item, index) => (
        <div key={item} className="border border-signal/60 bg-signal/10 px-3 py-3 text-bone">
          <span className="mr-2 text-signal">{`0${index + 1}`}</span>
          {item}
        </div>
      ))}
    </div>
  );
}

function CheckoutFormPanel({
  form,
  isProcessing,
  setForm,
}: {
  form: CheckoutForm;
  isProcessing: boolean;
  setForm: (form: CheckoutForm) => void;
}) {
  const update = (key: keyof CheckoutForm, value: string) => setForm({ ...form, [key]: value });

  return (
    <div className="border border-white/10 bg-carbon p-5 md:p-6">
      <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-signal">Customer profile</p>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <CheckoutInput disabled={isProcessing} label="Email" value={form.email} onChange={(value) => update('email', value)} />
        <CheckoutInput disabled={isProcessing} label="Full name" value={form.name} onChange={(value) => update('name', value)} />
        <CheckoutInput disabled={isProcessing} label="Street address" value={form.address} onChange={(value) => update('address', value)} wide />
        <CheckoutInput disabled={isProcessing} label="City" value={form.city} onChange={(value) => update('city', value)} />
        <CheckoutInput disabled={isProcessing} label="State" value={form.region} onChange={(value) => update('region', value)} />
        <CheckoutInput disabled={isProcessing} label="ZIP code" value={form.postal} onChange={(value) => update('postal', value)} />
      </div>

      <div className="mt-8">
        <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.28em] text-signal">Demo payment rail</p>
        <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
          {(['card', 'apple', 'google', 'klarna'] as PaymentMode[]).map((mode) => {
            const active = form.paymentMode === mode;
            const Icon = mode === 'card' ? CreditCard : mode === 'klarna' ? BadgeCheck : Smartphone;
            return (
              <button
                key={mode}
                className={`flex min-h-16 items-center justify-center gap-2 border px-3 font-mono text-[10px] font-bold uppercase tracking-[0.16em] transition ${
                  active ? 'border-signal bg-signal text-black' : 'border-white/10 bg-white/[0.03] text-bone hover:border-white/35'
                }`}
                disabled={isProcessing}
                onClick={() => update('paymentMode', mode)}
              >
                <Icon size={16} />
                {paymentLabels[mode]}
              </button>
            );
          })}
        </div>
        <p className="mt-3 font-mono text-[10px] uppercase leading-5 tracking-[0.14em] text-white/38">
          Demo card ending 4242 / tokenized locally for portfolio presentation.
        </p>
      </div>
    </div>
  );
}

function CheckoutInput({
  disabled,
  label,
  onChange,
  value,
  wide = false,
}: {
  disabled: boolean;
  label: string;
  onChange: (value: string) => void;
  value: string;
  wide?: boolean;
}) {
  return (
    <label className={`block ${wide ? 'md:col-span-2' : ''}`}>
      <span className="mb-2 block font-mono text-[10px] uppercase tracking-[0.2em] text-white/38">{label}</span>
      <input
        className="h-12 w-full border border-white/10 bg-black/35 px-3 font-mono text-sm text-bone outline-none transition placeholder:text-white/18 focus:border-signal/70"
        disabled={disabled}
        onChange={(event) => onChange(event.target.value)}
        placeholder={label}
        value={value}
      />
    </label>
  );
}

function OrderSummary({ onOpenCart }: { onOpenCart: () => void }) {
  const items = useCartStore((state) => state.items);

  return (
    <div className="border border-white/10 bg-carbon p-5">
      <div className="mb-5 flex items-center justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-signal">Order summary</p>
          <h2 className="mt-1 text-2xl font-black uppercase text-bone">Reserved units</h2>
        </div>
        <button className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/42 transition hover:text-signal" onClick={onOpenCart}>
          Edit cart
        </button>
      </div>

      {items.length === 0 ? (
        <div className="border border-dashed border-white/15 p-6 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/42">Cart is empty</p>
          <button className="mt-4 btn-secondary" onClick={() => navigateTo('/#shop')}>
            Return to drop
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item) => {
            const inventoryLeft = inventoryLeftByProduct[item.product.id] ?? 20;
            return (
              <div key={getItemKey(item)} className="grid grid-cols-[86px_1fr] gap-3 border border-white/10 bg-white/[0.03] p-3">
                <div
                  className="min-h-[104px] bg-void"
                  style={
                    item.product.imageSrc
                      ? {
                          backgroundImage: `url(${item.product.imageSrc})`,
                          backgroundSize: '300% 200%',
                          backgroundPosition: item.product.imagePosition ?? '50% 50%',
                        }
                      : { background: item.product.image }
                  }
                />
                <div>
                  <div className="flex justify-between gap-4">
                    <h3 className="font-semibold uppercase leading-tight text-bone">{item.product.name}</h3>
                    <span className="font-mono text-sm text-bone">{formatCurrency(item.product.price * item.quantity)}</span>
                  </div>
                  <p className="mt-2 font-mono text-[10px] uppercase leading-5 tracking-[0.16em] text-white/42">
                    {item.size} / {item.color} / qty {item.quantity}
                  </p>
                  <p className="mt-3 inline-block bg-signal px-1.5 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-black">
                    {inventoryLeft} left in allocation
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function PromoPanel({
  appliedPromo,
  applyPromo,
  promoCode,
  setPromoCode,
}: {
  appliedPromo: string;
  applyPromo: () => void;
  promoCode: string;
  setPromoCode: (value: string) => void;
}) {
  return (
    <div className="flex border border-white/10 bg-carbon">
      <input
        className="min-w-0 flex-1 bg-transparent px-3 py-3 font-mono text-xs uppercase tracking-[0.14em] text-bone outline-none placeholder:text-white/25"
        onChange={(event) => setPromoCode(event.target.value)}
        placeholder="Access code: NOIR10"
        value={promoCode}
      />
      <button
        className={`px-4 font-mono text-[10px] font-bold uppercase tracking-[0.18em] transition ${
          appliedPromo ? 'bg-signal text-black' : 'border-l border-white/10 text-bone hover:text-signal'
        }`}
        onClick={applyPromo}
      >
        {appliedPromo ? 'Applied' : 'Apply'}
      </button>
    </div>
  );
}

function Totals({
  discount,
  shipping,
  subtotal,
  tax,
  total,
}: {
  discount: number;
  shipping: number;
  subtotal: number;
  tax: number;
  total: number;
}) {
  return (
    <div className="border border-white/10 bg-carbon p-5">
      <div className="space-y-2 font-mono text-xs uppercase tracking-[0.18em] text-white/55">
        <div className="flex items-center justify-between">
          <span>Subtotal</span>
          <span>{formatCurrency(subtotal)}</span>
        </div>
        <div className="flex items-center justify-between text-signal">
          <span>Private credit</span>
          <span>-{formatCurrency(discount)}</span>
        </div>
        <div className="flex items-center justify-between">
          <span>Insured courier</span>
          <span>{formatCurrency(shipping)}</span>
        </div>
        <div className="flex items-center justify-between">
          <span>Tax</span>
          <span>{formatCurrency(tax)}</span>
        </div>
        <div className="flex items-center justify-between border-t border-white/10 pt-3 text-sm text-bone">
          <span>Total</span>
          <span>{formatCurrency(total)}</span>
        </div>
      </div>
    </div>
  );
}

function BusinessPanel({ estimatedWindow }: { estimatedWindow: string }) {
  return (
    <div className="grid gap-3 md:grid-cols-3">
      {[
        [ShieldCheck, 'Encrypted local demo', 'No payment or customer data leaves the browser.'],
        [Truck, estimatedWindow, 'Insured courier promise shown before order placement.'],
        [PackageCheck, 'Drop allocation', 'Reserved stock state and fake fulfillment status included.'],
      ].map(([Icon, title, copy]) => {
        const SignalIcon = Icon as typeof ShieldCheck;
        return (
          <div key={title as string} className="border border-white/10 bg-carbon p-5">
            <SignalIcon className="mb-5 text-signal" size={20} />
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-bone">{title as string}</h3>
            <p className="mt-3 text-sm leading-6 text-white/48">{copy as string}</p>
          </div>
        );
      })}
    </div>
  );
}

function ReceiptView({ receipt }: { receipt: Receipt }) {
  return (
    <main className="min-h-screen bg-void pt-16">
      <section className="mx-auto max-w-5xl px-5 py-16 md:px-8 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          className="border border-signal/45 bg-carbon p-6 md:p-10"
        >
          <div className="mb-8 grid h-16 w-16 place-items-center bg-signal text-black">
            <Check size={32} />
          </div>
          <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-signal">Demo order placed</p>
          <h1 className="mt-4 text-5xl font-black uppercase leading-none text-bone md:text-8xl">{receipt.orderId}</h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-white/58">
            A portfolio receipt would be sent to {receipt.email}. No payment was charged and no data left the browser.
          </p>

          <div className="mt-10 grid gap-3 md:grid-cols-2">
            {[
              ['Payment rail', paymentLabels[receipt.paymentMode]],
              ['Authorized total', formatCurrency(receipt.total)],
              ['Delivery window', receipt.estimatedWindow],
              ['Fulfillment status', 'Drop allocation reserved'],
            ].map(([label, value]) => (
              <div key={label} className="flex items-center justify-between border border-white/10 bg-white/[0.03] p-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/38">{label}</span>
                <span className="text-right font-mono text-xs uppercase tracking-[0.14em] text-bone">{value}</span>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <button className="btn-primary" onClick={() => navigateTo('/#shop')}>
              Continue shopping
            </button>
            <button className="btn-secondary" onClick={() => window.print()}>
              Print receipt
            </button>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
