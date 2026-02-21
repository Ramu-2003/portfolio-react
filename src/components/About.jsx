import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { personalData, education, certifications } from '../data/portfolioData';
import { GraduationCap, Award, MapPin, Mail, Phone, Globe } from 'lucide-react';

const About = () => {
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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  const contactInfo = [
    { icon: MapPin, label: 'Location', value: personalData.location },
    { icon: Mail, label: 'Email', value: personalData.email },
    { icon: Phone, label: 'Phone', value: personalData.phone },
    { icon: Globe, label: 'Website', value: personalData.website },
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="section-title">About Me</h2>
            <p className="section-subtitle">Get to know me better</p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left Column - About Content */}
            <motion.div variants={itemVariants} className="space-y-8">
              {/* Bio Card */}
              <div className="card">
                <h3 className="text-2xl font-bold mb-4 gradient-text">Who I Am</h3>
                <p className="text-gray-300 leading-relaxed mb-6">
                  {personalData.bio}
                </p>
                <p className="text-gray-400 leading-relaxed">
                  I'm passionate about creating elegant solutions to complex problems. 
                  My approach combines technical expertise with creative thinking to deliver 
                  products that not only work flawlessly but also provide exceptional user experiences.
                </p>
              </div>

              {/* Contact Info */}
              <div className="card">
                <h3 className="text-xl font-bold mb-6">Contact Information</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  {contactInfo.map((item) => (
                    <div key={item.label} className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-indigo-500/20 flex items-center justify-center">
                        <item.icon size={18} className="text-indigo-400" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">{item.label}</p>
                        <p className="text-sm text-gray-300">{item.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right Column - Education & Certifications */}
            <motion.div variants={itemVariants} className="space-y-8">
              {/* Education */}
              <div className="card">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
                    <GraduationCap size={24} className="text-white" />
                  </div>
                  <h3 className="text-xl font-bold">Education</h3>
                </div>
                <div className="space-y-6">
                  {education.map((edu) => (
                    <div key={edu.id} className="border-l-2 border-indigo-500/30 pl-4">
                      <h4 className="font-semibold text-white">{edu.degree}</h4>
                      <p className="text-indigo-400 text-sm">{edu.school}</p>
                      <p className="text-gray-500 text-sm">{edu.duration}</p>
                      <p className="text-gray-400 text-sm mt-1">{edu.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Certifications */}
              <div className="card">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center">
                    <Award size={24} className="text-white" />
                  </div>
                  <h3 className="text-xl font-bold">Certifications</h3>
                </div>
                <div className="space-y-4">
                  {certifications.map((cert, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                    >
                      <div>
                        <p className="font-medium text-white text-sm">{cert.name}</p>
                        <p className="text-gray-500 text-xs">{cert.issuer}</p>
                      </div>
                      <span className="text-xs text-cyan-400 font-medium">{cert.year}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
