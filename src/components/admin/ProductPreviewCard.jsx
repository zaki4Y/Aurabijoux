import React from 'react';
import { motion } from 'framer-motion';

const formatPrice = (value) => {
  const number = Number(value);
  if (!value || Number.isNaN(number)) return '— DH';
  return `${number.toLocaleString('en-US')} DH`;
};

const formatLabel = (value) => {
  if (!value) return 'Uncategorised';
  return value.charAt(0).toUpperCase() + value.slice(1);
};

const ProductPreviewCard = ({ product }) => {
  const badges = [
    product.inStock
      ? { label: 'In stock', tone: 'success' }
      : { label: 'Sold out', tone: 'muted' },
    product.isNew ? { label: 'New arrival', tone: 'gold' } : null,
    product.isBestseller ? { label: 'Bestseller', tone: 'gold' } : null,
  ].filter(Boolean);

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      className="admin-panel overflow-hidden"
    >
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
        <span className="admin-label">Live preview</span>
        <span className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-bone/30">
          <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-primary-500" />
          Updating
        </span>
      </div>

      <div className="relative aspect-[4/3] overflow-hidden bg-ink-800 sm:aspect-[4/5]">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name || 'Product preview'}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-3 px-8 text-center">
            <svg
              className="h-9 w-9 text-bone/20"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.2}
                d="M4 16l4.6-4.6a2 2 0 012.8 0L16 16m-2-2l1.6-1.6a2 2 0 012.8 0L20 14M4 6h16v12H4z"
              />
            </svg>
            <p className="text-[10px] uppercase tracking-[0.22em] text-bone/30">
              No image yet
            </p>
            <p className="text-xs leading-relaxed text-bone/25">
              Add a photograph to see the card come alive.
            </p>
          </div>
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/85 via-ink-950/10 to-transparent" />

        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
          {badges.map((badge) => (
            <span
              key={badge.label}
              className={`rounded-full border px-3 py-1 text-[9px] uppercase tracking-[0.16em] backdrop-blur ${
                badge.tone === 'success'
                  ? 'border-semantic-success/40 bg-semantic-success/15 text-[#9BC3AC]'
                  : badge.tone === 'gold'
                    ? 'border-primary-500/40 bg-primary-500/15 text-primary-200'
                    : 'border-white/15 bg-ink-950/60 text-bone/50'
              }`}
            >
              {badge.label}
            </span>
          ))}
        </div>

        <div className="absolute inset-x-0 bottom-0 p-5">
          <p className="text-[10px] uppercase tracking-[0.22em] text-primary-300/80">
            {formatLabel(product.category)}
          </p>
          <h3 className="mt-2 font-serif text-2xl leading-tight text-bone">
            {product.name || 'Untitled piece'}
          </h3>
          <div className="mt-2 flex items-baseline gap-3">
            <span className="text-sm text-bone/80">{formatPrice(product.price)}</span>
            {product.originalPrice ? (
              <span className="text-xs text-bone/35 line-through">
                {formatPrice(product.originalPrice)}
              </span>
            ) : null}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 px-5 py-4">
        <p className="text-[11px] leading-relaxed text-bone/35">
          This is how the piece will be presented in the boutique.
        </p>
      </div>
    </motion.div>
  );
};

export default ProductPreviewCard;
