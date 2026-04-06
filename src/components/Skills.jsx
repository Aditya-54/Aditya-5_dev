import React from 'react';
import { motion } from 'framer-motion';

const skillCategories = [
  {
    title: 'Languages',
    skills: ['Python', 'C++', 'JavaScript', 'SQL', 'C']
  },
  {
    title: 'Frameworks',
    skills: ['React', 'Node.js', 'Express', 'FastAPI', 'Flask', 'Socket.io']
  },
  {
    title: 'AI / ML',
    skills: ['PyTorch', 'OpenCV', 'NumPy', 'YOLOv8', 'LLaMA']
  },
  {
    title: 'Eng / DBs',
    skills: ['Redis', 'PostgreSQL', 'MongoDB', 'MySQL', 'Docker']
  }
];

const Skills = () => {
  return (
    <section id="skills" className="section-padding border-y border-box">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="heading-giant">
          <span className="heading-white-part">Tech</span> <span className="heading-gray-part">Stack</span>
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16 mt-20">
          {skillCategories.map((category, idx) => (
            <motion.div 
              key={idx}
              className=""
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
            >
              <h3 className="text-xl font-black uppercase text-fg-light dark:text-fg-dark mb-6 tracking-tighter border-b-2 border-black dark:border-white pb-2 inline-block">
                {category.title}
              </h3>
              <ul className="space-y-4">
                {category.skills.map((skill, sIdx) => (
                  <li 
                    key={sIdx}
                    className="text-muted-light dark:text-muted-dark text-lg font-medium tracking-wide flex items-center gap-3"
                  >
                    <span className="w-1.5 h-1.5 bg-black dark:bg-white rounded-full opacity-50"></span>
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Skills;
