'use client';

import { motion } from 'framer-motion';
import styles from './About.module.scss';

export default function About() {
  return (
    <section id="about" className={styles.about}>
      <div className="container">
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <span className={styles.sectionLabel}>01 — About</span>
          <h2 className={styles.sectionTitle}>
            Building with purpose.<br />
            <span className="gradient-text">Learning by shipping.</span>
          </h2>
        </motion.div>

        <div className={styles.grid}>
          <motion.div
            className={styles.story}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p>
              I’m a 2nd-year Information Technology undergraduate at{' '}
              <strong>Finolex Academy of Management and Technology (FAMT)</strong>, 
              Ratnagiri — affiliated with the University of Mumbai (2023–2027).
            </p>
            <p>
              I love turning ideas into working products. Whether it’s a full-stack 
              platform, an AI-powered tool, or a polished Chrome extension, I focus on 
              clean architecture, thoughtful UI, and real user value.
            </p>
            <p>
              As <strong>Head of Group</strong> for the Skill-To-Income capstone project, 
              I led a 4-member team through planning, design thinking, and delivery — 
              an experience that taught me as much about leadership as it did about code.
            </p>
          </motion.div>

          <motion.div
            className={styles.stats}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className={styles.statCard}>
              <span className={styles.statNumber}>52+</span>
              <span className={styles.statLabel}>GitHub Contributions</span>
            </div>
            <div className={styles.statCard}>
              <span className={styles.statNumber}>7+</span>
              <span className={styles.statLabel}>Shipped Projects</span>
            </div>
            <div className={styles.statCard}>
              <span className={styles.statNumber}>2</span>
              <span className={styles.statLabel}>Internships</span>
            </div>
            <div className={styles.statCard}>
              <span className={styles.statNumber}>1</span>
              <span className={styles.statLabel}>Team Lead Role</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
