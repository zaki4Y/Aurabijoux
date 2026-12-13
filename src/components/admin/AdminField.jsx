import React from 'react';

const AdminField = ({
  id,
  label,
  hint,
  error,
  required = false,
  className = '',
  children,
}) => {
  const Label = id ? 'label' : 'span';

  return (
    <div className={`space-y-2 ${className}`}>
      <div className="flex items-baseline justify-between gap-4">
        <Label htmlFor={id || undefined} className="admin-label">
          {label}
          {required && (
            <span className="ml-1 text-primary-500" aria-hidden="true">
              *
            </span>
          )}
        </Label>
        {hint && (
          <span className="text-[11px] tracking-wide text-bone/30">{hint}</span>
        )}
      </div>
      {children}
      {error && (
        <p className="text-xs text-semantic-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
};

export default AdminField;
