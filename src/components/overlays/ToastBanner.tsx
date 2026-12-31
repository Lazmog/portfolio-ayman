import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../../context/AppContext';
import { MOTION_EASE } from '../../config/motion';

export const ToastBanner: React.FC = () => {
  const { toast } = useApp();

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          className="toast-banner"
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.95 }}
          transition={{ duration: 0.3, ease: MOTION_EASE.expoOut }}
        >
          <span className="toast-dot" aria-hidden="true" />
          <span>{toast}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
