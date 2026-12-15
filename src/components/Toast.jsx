import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Toast = ({ message, type = 'success', onClose, duration = 3000, isVisible = true }) => {
  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(() => onClose(), duration);
      return () => clearTimeout(timer);
    }
  }, [duration, onClose]);

  const typeBg = {
    success: 'bg-semantic-success dark:bg-semantic-success/95 border border-semantic-success/40 dark:border-semantic-success/80',
    error: 'bg-semantic-error dark:bg-semantic-error/95 border border-semantic-error/40 dark:border-semantic-error/60',
    info: 'bg-primary-500 dark:bg-primary-900/95 border border-primary-400/40 dark:border-primary-500/80',
  };
  // Light mode: dark text,  dark mode: white text
  const typeText = {
    success: 'text-neutral-900 dark:text-white',
    error: 'text-white',
    info: 'text-neutral-900 dark:text-white',
  };

  const iconStyles = {
    success: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
      </svg>
    ),
    error: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
      </svg>
    ),
    info: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -40 }}
          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
          className={`backdrop-blur-xl glass-strong px-6 py-4 rounded-lg shadow-strong flex items-center space-x-3 min-w-[300px] max-w-md ${typeBg[type]} ${typeText[type]}`}
          role={type === 'error' ? 'alert' : 'status'}
          aria-live={type === 'error' ? 'assertive' : 'polite'}
        >
          <div className="flex-shrink-0">
            {iconStyles[type]}
          </div>
          <p className={`flex-1 font-medium ${typeText[type]}`}>{message}</p>
          <button
            onClick={onClose}
            type="button"
            className="inline-flex min-h-11 min-w-11 flex-shrink-0 items-center justify-center rounded-full hover:opacity-75 transition-opacity duration-200"
            aria-label="Close notification"
          >
            <svg className={`w-5 h-5 ${typeText[type]}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Toast;

