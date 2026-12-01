import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';

const Toast = ({ message }) => (
  <div className="fixed bottom-6 inset-x-0 z-[60] flex justify-center pointer-events-none" aria-live="polite">
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          className="inline-flex items-center gap-2 rounded-full bg-black text-white dark:bg-white dark:text-black px-4 py-2.5 text-sm font-semibold shadow-2xl"
        >
          <Check size={16} /> {message}
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

export default Toast;
