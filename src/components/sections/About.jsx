import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import styles from './About.module.css';

export default function About() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const imgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section id="about" className="section-padding" ref={containerRef}>
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className={styles.container}
      >
        <div className={styles.textContent}>
          <h2 className="heading-md">
            About <span className="text-gradient">Me</span>
          </h2>
          <div className={styles.divider} />
          
          <p className="text-body" style={{ marginBottom: '1.5rem' }}>
            I am deeply curious about how data can be used to build smart and efficient systems.
            I believe in learning by doing, and I continuously explore new technologies, tools, 
            and frameworks to enhance my technical skills. 
          </p>
          <p className="text-body" style={{ marginBottom: '2rem' }}>
            My goal is to become a skilled Machine Learning Engineer and contribute to impactful AI-driven solutions.
          </p>

          <div className={styles.qualities}>
            {['Strong learning mindset', 'Curious about new technologies', 'Problem-solving oriented', 'Consistent and self-motivated'].map((quality, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * idx, duration: 0.5 }}
                className={styles.qualityItem}
              >
                <div className={styles.bullet} />
                <span>{quality}</span>
              </motion.div>
            ))}
          </div>

          <div className={styles.objectiveCard}>
            <p>
              "To build a strong foundation in Machine Learning and Artificial Intelligence, gain real-world experience through projects and internships, and grow as a software professional who can design intelligent and scalable solutions."
            </p>
          </div>
        </div>

        <div className={styles.imageWrapper}>
          <motion.div style={{ y: imgY }} className={styles.imageContainer}>
            <img 
              src="/assets/photo.jpg" 
              alt="Ritesh Bhaskar" 
              className={styles.profileImage} 
            />
            <div className={styles.imageOverlay} />
            <div className={styles.glowEffect} />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
