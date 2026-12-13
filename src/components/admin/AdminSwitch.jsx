import React from 'react';

const AdminSwitch = ({ name, checked, onChange, label, description }) => {
  return (
    <label
      htmlFor={`switch-${name}`}
      className="group flex cursor-pointer items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-4 transition-all duration-300 hover:border-primary-500/30 hover:bg-white/[0.04]"
    >
      <span className="relative mt-0.5 inline-flex h-6 w-11 flex-shrink-0 items-center">
        <input
          id={`switch-${name}`}
          type="checkbox"
          name={name}
          checked={checked}
          onChange={onChange}
          className="peer sr-only"
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full border border-white/15 bg-ink-700 transition-colors duration-300 peer-checked:border-primary-500/60 peer-checked:bg-primary-500/20 peer-focus-visible:ring-2 peer-focus-visible:ring-primary-500 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-ink-900"
        />
        <span
          aria-hidden="true"
          className="absolute left-1 h-4 w-4 rounded-full bg-bone/50 transition-all duration-300 peer-checked:left-6 peer-checked:bg-primary-400"
        />
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-medium text-bone/90">{label}</span>
        {description && (
          <span className="mt-1 block text-xs leading-relaxed text-bone/40">
            {description}
          </span>
        )}
      </span>
    </label>
  );
};

export default AdminSwitch;
