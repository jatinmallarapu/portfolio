import React from 'react';
import { motion } from 'framer-motion';
import { FiBriefcase, FiMapPin, FiCalendar } from 'react-icons/fi';
import { resumeData } from '../data/resume';
import './Experience.scss';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="experience-section">
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        Work Experience
      </motion.h2>

      <div className="timeline-container">
        <div className="timeline-line" aria-hidden="true" />
        {resumeData.experience.map((job, i) => (
          <motion.article
            key={`${job.company}-${job.period}`}
            className={`timeline-item ${i % 2 === 0 ? 'left' : 'right'}`}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: Math.min(i * 0.08, 0.32) }}
          >
            <div className="timeline-node" aria-hidden="true">
              <FiBriefcase />
            </div>

            <div className="timeline-card">
              <div className="card-header">
                <div className="job-identity">
                  <h3 className="job-role">{job.role}</h3>
                  <h4 className="job-company">{job.company}</h4>
                </div>
                <div className="meta-tags">
                  <span className="tag period">
                    <FiCalendar aria-hidden="true" />
                    <span>{job.period}</span>
                  </span>
                  <span className="tag location">
                    <FiMapPin aria-hidden="true" />
                    <span>{job.location}</span>
                  </span>
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
};

export default Experience;
