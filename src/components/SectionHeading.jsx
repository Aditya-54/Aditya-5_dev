import React from 'react';
import { motion } from 'framer-motion';

const SectionHeading = ({ eyebrow, white, gray, children }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-80px' }}
    transition={{ duration: 0.5 }}
    className="mb-10 md:mb-14"
  >
    <p className="eyebrow mb-4">{eyebrow}</p>
    <h2 className="heading-giant">
      <span className="heading-white-part">{white}</span> <span className="heading-gray-part">{gray}</span>
    </h2>
    {children && <div className="mt-6 max-w-2xl text-lg text-gray-600 dark:text-gray-400">{children}</div>}
  </motion.div>
);

export default SectionHeading;
