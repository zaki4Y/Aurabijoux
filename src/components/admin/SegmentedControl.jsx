import React from 'react';

const SegmentedControl = ({ name, value, onChange, options, label }) => {
  return (
    <div
      role="group"
      aria-label={label || name}
      className="grid grid-cols-2 gap-2 sm:grid-cols-4"
    >
      {options.map((option) => {
        const isActive = value === option.value;

        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(option.value)}
            className={`rounded-full border px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.18em] transition-all duration-300 focus-visible:ring-offset-ink-900 ${
              isActive
                ? 'border-primary-500/60 bg-primary-500/15 text-primary-200 shadow-[0_0_30px_-12px_rgba(185,155,107,0.8)]'
                : 'border-white/10 bg-white/[0.02] text-bone/45 hover:border-white/20 hover:text-bone/80'
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
};

export default SegmentedControl;
