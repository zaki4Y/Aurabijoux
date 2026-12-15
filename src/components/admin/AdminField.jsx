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
  const errorId = id && error ? `${id}-error` : undefined;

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
          <span className="text-xs tracking-wide text-bone/70">{hint}</span>
        )}
      </div>
      {children}
      {error && (
        <p id={errorId} className="text-sm text-semantic-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
};

export default AdminField;
