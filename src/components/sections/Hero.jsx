import { motion } from 'framer-motion';
import { ArrowDown, ChevronRight } from 'lucide-react';
import ParticlesBackground from '../ui/ParticlesBackground';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section id="home" className={styles.heroSection}>
      <ParticlesBackground />
      
      <div className={styles.content}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className={styles.introBox}
        >
          <motion.h2 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className={styles.greeting}
          >
            Hi, I'm
          </motion.h2>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className={`heading-lg ${styles.name}`}
          >
            Ritesh Bhaskar<span className="text-gradient">.</span>
          </motion.h1>

          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className={styles.title}
          >
            B.Tech (CSE – AI) Student | Aspiring ML Engineer
          </motion.h3>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className={`text-body ${styles.description}`}
          >
            I am a passionate Computer Science student specializing in Artificial Intelligence. 
            I build intelligent systems and turn data into real-world impactful solutions.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className={styles.actions}
          >
            <a href="#projects" className={styles.primaryBtn}>
              Explore Work <ChevronRight size={18} />
            </a>
            <a href="#contact" className={styles.secondaryBtn}>
              Get In Touch
            </a>
          </motion.div>
        </motion.div>
      </div>

      <motion.a 
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className={styles.scrollIndicator}
      >
        <div className={styles.mouse}>
          <motion.div 
            animate={{ y: [0, 15, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className={styles.wheel}
          />
        </div>
        <span className={styles.scrollText}>Scroll Down</span>
      </motion.a>
    </section>
  );
}
