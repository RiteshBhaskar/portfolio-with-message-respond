import { motion } from 'framer-motion';
import styles from './Skills.module.css';

const skillCategories = [
  {
    title: "Programming Languages",
    skills: [
      { name: "Python", level: 75 },
      { name: "C / C++", level: 65 },
      { name: "Java (Basics)", level: 45 }
    ]
  },
  {
    title: "Machine Learning & AI",
    skills: [
      { name: "ML Fundamentals", level: 70 },
      { name: "Supervised / Unsupervised", level: 60 },
      { name: "Model Training & Eval", level: 65 },
      { name: "Data Preprocessing", level: 75 }
    ]
  },
  {
    title: "Tools & Technologies",
    skills: [
      { name: "NumPy & Pandas", level: 75 },
      { name: "Scikit-learn", level: 70 },
      { name: "Matplotlib", level: 60 },
      { name: "Git & GitHub", level: 65 }
    ]
  },
  {
    title: "Other Skills",
    skills: [
      { name: "Data Structures & Algorithms", level: 55 },
      { name: "Problem Solving", level: 70 },
      { name: "Logical Thinking", level: 75 }
    ]
  }
];

export default function Skills() {
  return (
    <section id="skills" className={`section-padding ${styles.skillsSection}`}>
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        className={styles.header}
      >
        <h2 className="heading-md">
          Technical <span className="text-gradient">Skills</span>
        </h2>
        <p className="text-body">Tools and technologies I use to build intelligent systems.</p>
      </motion.div>

      <div className={styles.grid}>
        {skillCategories.map((category, catIdx) => (
          <motion.div 
            key={catIdx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: catIdx * 0.1, duration: 0.5 }}
            className="glass-panel"
            style={{ padding: '2rem' }}
          >
            <h3 className={styles.categoryTitle}>{category.title}</h3>
            <div className={styles.skillsList}>
              {category.skills.map((skill, skillIdx) => (
                <div key={skillIdx} className={styles.skillItem}>
                  <div className={styles.skillHeader}>
                    <span className={styles.skillName}>{skill.name}</span>
                    <span className={styles.skillLevel}>{skill.level}%</span>
                  </div>
                  <div className={styles.progressTrack}>
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 + (skillIdx * 0.1), duration: 1, ease: "easeOut" }}
                      className={styles.progressFill}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
