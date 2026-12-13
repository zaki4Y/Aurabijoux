import React from 'react';

const AdminShell = ({ children, className = '' }) => {
  return (
    <div className={`admin-page ${className}`}>
      <div className="admin-glow" aria-hidden="true" />
      <div className="admin-glow admin-glow--right" aria-hidden="true" />
      <div className="admin-grain" aria-hidden="true" />
      <div className="relative z-10">{children}</div>
    </div>
  );
};

export default AdminShell;
