import React from 'react';
import { motion } from 'framer-motion';

const Achievements = () => {
  const stats = [
    {
      value: "400+",
      label: "LeetCode",
      desc: "Top 10% (1700+ Rating)",
    },
    {
      value: "3-Star",
      label: "CodeChef",
      desc: "1600+ Rating Peak",
    },
    {
      value: "500+",
      label: "Commits",
      desc: "Open Source Activity",
    }
  ];

  return (
    <section id="achievements" className="section-padding bg-black text-white py-32 rounded-3xl mx-4 my-12 md:mx-12 lg:mx-24 shadow-2xl relative overflow-hidden dark:bg-white dark:text-black transition-colors duration-300">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="relative z-10"
      >
        <div className="grid md:grid-cols-3 gap-12 divide-y md:divide-y-0 md:divide-x divide-gray-800 dark:divide-gray-200">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              className="flex flex-col items-center text-center pt-8 md:pt-0 pb-8 md:pb-0 px-4"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.15 }}
            >
              <div className="text-6xl md:text-8xl font-black tracking-tighter mb-4">
                {stat.value}
              </div>
              <div className="text-xl md:text-2xl font-bold uppercase tracking-widest mb-2 opacity-90">
                {stat.label}
              </div>
              <div className="text-sm font-medium opacity-60 uppercase tracking-widest">
                {stat.desc}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Achievements;
