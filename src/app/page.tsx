'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import styles from './page.module.scss';

export default function Home() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <main className={styles.main}>
      <Navbar />
      <Hero />
      <About />
      
      {/* Experience Section */}
      <section id="experience" className={styles.section}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.label}>02 — Experience</span>
            <h2 className={styles.title}>Where I’ve been building</h2>
          </div>
          
          <div className={styles.timeline}>
            <div className={styles.timelineItem}>
              <div className={styles.timelineDot} />
              <div className={styles.timelineContent}>
                <div className={styles.timelineHeader}>
                  <h3>Android Development Intern</h3>
                  <span className={styles.period}>Jul – Aug 2026</span>
                </div>
                <p className={styles.company}>Cognifyz IT Solutions Pvt. Ltd.</p>
                <p className={styles.desc}>
                  Built interactive Android applications covering core concepts (Activities, RecyclerView, SQLite, Intents). 
                  Recognized for dedication, attention to detail, and strong learning attitude.
                </p>
              </div>
            </div>

            <div className={styles.timelineItem}>
              <div className={styles.timelineDot} />
              <div className={styles.timelineContent}>
                <div className={styles.timelineHeader}>
                  <h3>IT Intern</h3>
                  <span className={styles.period}>Jun 2026 – Present</span>
                </div>
                <p className={styles.company}>Imperative Business Ventures Ltd (IBVL)</p>
                <p className={styles.desc}>
                  3-month rigorous internship program (min. 54 hrs/week). Working on real-world IT projects 
                  in a professional environment.
                </p>
              </div>
            </div>

            <div className={styles.timelineItem}>
              <div className={styles.timelineDot} />
              <div className={styles.timelineContent}>
                <div className={styles.timelineHeader}>
                  <h3>Open Source & Freelance Developer</h3>
                  <span className={styles.period}>2023 – Present</span>
                </div>
                <p className={styles.company}>Self-Directed · Remote</p>
                <p className={styles.desc}>
                  Maintained 5+ public repositories with 52+ contributions. Built client-facing web projects 
                  and earned GitHub achievements (YOLO, Arachnophile, Star Gazer).
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className={styles.sectionAlt}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.label}>03 — Projects</span>
            <h2 className={styles.title}>Selected work</h2>
          </div>

          <div className={styles.projectGrid}>
            {[
              {
                title: 'MindSpace AI / MindEase',
                desc: 'AI-powered mental wellness platform with real-time sentiment analysis, crisis detection, and guided journaling for Indian youth.',
                stack: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL'],
                featured: true,
              },
              {
                title: 'Skill-To-Income',
                desc: 'Micro-internship marketplace connecting Indian college students with verified short-term opportunities. Led 4-member team as Head of Group.',
                stack: ['React', 'Node.js', 'MongoDB', 'Socket.IO'],
                featured: true,
              },
              {
                title: 'VoiceHire',
                desc: 'AI Voice project currently in development — building intelligent voice-based hiring and interaction experiences.',
                stack: ['AI', 'Python', 'Voice Tech'],
                featured: true,
              },
              {
                title: 'Instagram Engagement Viewer',
                desc: 'Production-grade Manifest V3 Chrome Extension with React + Tailwind for real-time Instagram engagement analytics via DOM scraping.',
                stack: ['React', 'Chrome MV3', 'Tailwind'],
              },
              {
                title: 'Anti-Gravity Game',
                desc: 'Physics-based Pygame game with Google Gemini API integration for dynamic level generation and adaptive gameplay.',
                stack: ['Python', 'Pygame', 'Gemini API'],
              },
              {
                title: 'Student Management System',
                desc: 'Full CRUD web application with role-based access, course enrollment, and grade tracking using Spring Boot + MySQL.',
                stack: ['Java', 'Spring Boot', 'MySQL'],
              },
              {
                title: 'Android Learning Hub',
                desc: 'Interactive Android app teaching core development concepts through modular lessons (built during Cognifyz internship).',
                stack: ['Java', 'Android', 'SQLite'],
              },
            ].map((project) => (
              <div 
                key={project.title} 
                className={`${styles.projectCard} ${project.featured ? styles.featured : ''}`}
              >
                <h3>{project.title}</h3>
                <p>{project.desc}</p>
                <div className={styles.tags}>
                  {project.stack.map((tech) => (
                    <span key={tech} className={styles.tag}>{tech}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className={styles.section}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.label}>04 — Skills</span>
            <h2 className={styles.title}>Technologies I work with</h2>
          </div>

          <div className={styles.skillsGrid}>
            {[
              { category: 'Frontend', items: ['React.js', 'TypeScript', 'JavaScript', 'Next.js', 'HTML5/CSS3', 'Tailwind CSS', 'SCSS'] },
              { category: 'Backend', items: ['Python', 'FastAPI', 'Java', 'Spring Boot', 'Node.js', 'REST APIs'] },
              { category: 'Database', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Firebase', 'SQLite'] },
              { category: 'AI & Tools', items: ['Google Gemini API', 'Claude API', 'Chrome Extensions (MV3)', 'Docker', 'Git/GitHub', 'Pygame'] },
              { category: 'Mobile', items: ['Android (Java)', 'Material Design'] },
            ].map((group) => (
              <div key={group.category} className={styles.skillGroup}>
                <h4>{group.category}</h4>
                <div className={styles.skillPills}>
                  {group.items.map((item) => (
                    <span key={item} className={styles.pill}>{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className={styles.sectionAlt}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.label}>05 — Achievements</span>
            <h2 className={styles.title}>Milestones & recognition</h2>
          </div>
          <div className={styles.achievements}>
            {[
              'Head of Group — Skill-To-Income Capstone Project (led 4-member team)',
              '52+ GitHub contributions across 5+ active repositories',
              'GitHub Achievements: YOLO · Arachnophile · Star Gazer',
              'Cognifyz Internship Completion with excellent feedback on dedication & detail',
              'Shipped production Manifest V3 Chrome Extension as a 2nd-year student',
              'HackSoft Web Hackathon 2024 — rapid prototyping under constraints',
            ].map((item, i) => (
              <div key={i} className={styles.achievementItem}>
                <span className={styles.achNum}>{String(i + 1).padStart(2, '0')}</span>
                <p>{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className={styles.contactSection}>
        <div className="container">
          <div className={styles.contactContent}>
            <span className={styles.label}>06 — Contact</span>
            <h2 className={styles.contactTitle}>
              Let’s build something<br />
              <span className="gradient-text">great together.</span>
            </h2>
            <p className={styles.contactSub}>
              Open to internships, collaborations, and interesting projects.
            </p>

            <div className={styles.contactLinks}>
              <a href="mailto:rohitdmohotkar005@gmail.com" className={styles.contactLink}>
                <span>Email</span>
                <strong>rohitdmohotkar005@gmail.com</strong>
              </a>
              <a href="tel:+918600988168" className={styles.contactLink}>
                <span>Phone</span>
                <strong>+91 86009 88168</strong>
              </a>
              <a href="https://github.com/rohit-devs" target="_blank" rel="noopener noreferrer" className={styles.contactLink}>
                <span>GitHub</span>
                <strong>github.com/rohit-devs</strong>
              </a>
              <a href="https://linkedin.com/in/rohitdmohotkar" target="_blank" rel="noopener noreferrer" className={styles.contactLink}>
                <span>LinkedIn</span>
                <strong>linkedin.com/in/rohitdmohotkar</strong>
              </a>
            </div>

            <p className={styles.location}>📍 Ratnagiri, Maharashtra, India</p>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className="container">
          <p>© {year ?? ""} Rohit Mohotkar. Built with Next.js & SCSS.</p>
          <p className={styles.footerNote}>Designed & developed with focus on craft.</p>
        </div>
      </footer>
    </main>
  );
}