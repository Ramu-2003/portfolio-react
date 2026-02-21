import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { experience } from '../data/portfolioData';
import { Briefcase, Calendar, MapPin, ChevronRight } from 'lucide-react';

const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="experience" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="section-title">Work Experience</h2>
            <p className="section-subtitle">My professional journey</p>
          </motion.div>

          {/* Timeline */}
          <div className="max-w-4xl mx-auto">
            {experience.map((job, index) => (
              <motion.div
                key={job.id}
                variants={itemVariants}
                className="relative pl-8 md:pl-0"
              >
                {/* Timeline Line */}
                {index !== experience.length - 1 && (
                  <div className="absolute left-4 md:left-1/2 top-16 bottom-0 w-px bg-gradient-to-b from-indigo-500 to-transparent" />
                )}

                <div className={`md:flex items-start gap-8 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  {/* Timeline Dot */}
                  <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 top-0">
                    <motion.div
                      className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center"
                      whileHover={{ scale: 1.2 }}
                    >
                      <Briefcase size={14} className="text-white" />
                    </motion.div>
                  </div>

                  {/* Content */}
                  <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:text-left md:pl-12'}`}>
                    <motion.div
                      className="card hover:border-indigo-500/30 transition-all"
                      whileHover={{ y: -5 }}
                    >
                      {/* Header */}
                      <div className={`flex flex-col ${index % 2 === 0 ? 'md:items-end' : 'md:items-start'} mb-4`}>
                        <span className="inline-block px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-400 text-xs font-medium mb-2">
                          {job.type}
                        </span>
                        <h3 className="text-xl font-bold text-white">{job.role}</h3>
                        <p className="text-indigo-400 font-medium">{job.company}</p>
                      </div>

                      {/* Meta Info */}
                      <div className={`flex flex-wrap gap-4 text-sm text-gray-500 mb-4 ${index % 2 === 0 ? 'md:justify-end' : 'md:justify-start'}`}>
                        <span className="flex items-center gap-1">
                          <Calendar size={14} />
                          {job.duration}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin size={14} />
                          {job.location}
                        </span>
                      </div>

                      {/* Description */}
                      <p className="text-gray-400 mb-4 text-sm leading-relaxed">
                        {job.description}
                      </p>

                      {/* Achievements */}
                      <ul className={`space-y-2 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                        {job.achievements.map((achievement, i) => (
                          <li
                            key={i}
                            className={`flex items-start gap-2 text-sm text-gray-300 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
                          >
                            <ChevronRight size={16} className="text-cyan-400 flex-shrink-0 mt-0.5" />
                            <span>{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  </div>

                  {/* Empty space for alternating layout */}
                  <div className="hidden md:block md:w-1/2" />
                </div>

                {/* Spacing between items */}
                {index !== experience.length - 1 && <div className="h-8" />}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
