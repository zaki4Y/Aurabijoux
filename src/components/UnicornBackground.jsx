import React from 'react';

const UnicornBackground = () => (
  <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
    <div className="absolute -left-40 top-[15%] h-[30rem] w-[30rem] rounded-full bg-primary-500/5 blur-3xl" />
    <div className="absolute -bottom-64 -right-40 h-[36rem] w-[36rem] rounded-full bg-primary-300/5 blur-3xl" />
  </div>
);

export default UnicornBackground;
