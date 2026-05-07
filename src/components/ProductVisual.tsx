type ProductVisualProps = {
  gradient: string;
  silhouette: string;
  src?: string;
  imagePosition?: string;
  className?: string;
};

export function ProductVisual({ gradient, silhouette, src, imagePosition, className = '' }: ProductVisualProps) {
  return (
    <div
      className={`product-visual relative overflow-hidden border border-white/10 bg-carbon ${className}`}
      style={{ background: gradient }}
    >
      {src && (
        <div
          className="absolute inset-0 opacity-95"
          style={{
            backgroundImage: `url(${src})`,
            backgroundSize: '300% 200%',
            backgroundPosition: imagePosition ?? '50% 50%',
            backgroundRepeat: 'no-repeat',
          }}
        />
      )}
      <div className="absolute inset-0 bg-carbon-grid bg-[length:28px_28px] opacity-20" />
      <div className="absolute inset-0 bg-scanline bg-[length:100%_4px] opacity-[0.06]" />
      {!src && <div className={`product-shape ${silhouette}`} />}
      <div className="absolute left-4 top-4 h-2 w-12 bg-signal" />
      <div className="absolute bottom-4 right-4 font-mono text-[10px] uppercase tracking-[0.32em] text-white/45">
        NS FIELD UNIT
      </div>
    </div>
  );
}
