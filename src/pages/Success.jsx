import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';

const Success = () => {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get('session_id');
  const [status, setStatus] = useState('checking');

  useEffect(() => {
    let isCurrent = true;

    if (!sessionId) {
      setStatus('unverified');
      return () => { isCurrent = false; };
    }

    fetch(`/api/checkout-session/${encodeURIComponent(sessionId)}`)
      .then((response) => response.ok ? response.json() : { paid: false })
      .then((data) => {
        if (isCurrent) setStatus(data.paid ? 'paid' : 'unverified');
      })
      .catch(() => {
        if (isCurrent) setStatus('unverified');
      });

    return () => { isCurrent = false; };
  }, [sessionId]);

  const isPaid = status === 'paid';
  const isChecking = status === 'checking';

  return (
    <section className="py-xxxl">
      <div className="container-luxury max-w-3xl">
        <div className="card-glass p-10 text-center">
          <div className={`mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full ${isPaid ? 'bg-semantic-success/15 text-semantic-success' : 'bg-primary-500/15 text-primary-300'}`}>
            <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isPaid ? 'M5 13l4 4L19 7' : isChecking ? 'M12 6v6l4 2' : 'M6 6l12 12M18 6L6 18'} />
            </svg>
          </div>
          <h1 className="text-section-gradient mb-4">
            {isChecking ? 'Verifying your payment' : isPaid ? 'Thank you for your order' : 'Payment not confirmed'}
          </h1>
          <p className="text-lg text-neutral-700 dark:text-neutral-100 leading-relaxed max-w-xl mx-auto">
            {isChecking
              ? 'Please wait while we confirm your payment with Stripe.'
              : isPaid
                ? 'Stripe confirmed your payment. Thank you for choosing Aura.'
                : 'We could not verify a completed payment. If you completed checkout, please contact us before trying again.'}
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
            {!isChecking && (
              <>
                <Link to={isPaid ? '/shop' : '/contact'} className="btn-primary px-6 py-3 rounded-md">
                  {isPaid ? 'Continue Shopping' : 'Contact Aura'}
                </Link>
                <Link to="/" className="btn-secondary px-6 py-3 rounded-md">Back Home</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Success;
