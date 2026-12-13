import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => (
  <section className="container-luxury flex min-h-[65vh] items-center justify-center py-16 text-center">
    <div className="max-w-xl">
      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-primary-400">
        Aura Atelier · 404
      </p>
      <p aria-hidden="true" className="font-serif text-8xl leading-none text-primary-400/80 sm:text-9xl">
        404
      </p>
      <h1 className="mt-6 font-serif text-3xl font-medium text-neutral-900 dark:text-neutral-100 sm:text-4xl">
        This page is out of the collection.
      </h1>
      <p className="mx-auto mt-4 max-w-md text-neutral-600 dark:text-neutral-300">
        The link may be outdated, or the page may have moved. Let’s take you back to Aura.
      </p>
      <Link to="/" className="btn-primary mt-8 inline-flex items-center justify-center gap-2 px-8 no-underline">
        Back to home
        <span aria-hidden="true">→</span>
      </Link>
    </div>
  </section>
);

export default NotFound;
