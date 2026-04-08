import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { FaGithub as Github } from 'react-icons/fa';
import styles from './Projects.module.css';

const projects = [
  {
    title: "Brain Tumor Detection",
    description: "Built a machine learning-based system to classify MRI brain images. Applied data preprocessing and model evaluation techniques. Gained practical experience in handling real datasets.",
    tags: ["Python", "Machine Learning", "Image Processing", "Scikit-learn", "Flask"],
    liveUrl: "https://tumorai-ydav.onrender.com",
    githubUrl: "#",
  },
  {
    title: "Student Management System",
    description: "Developed a basic management system using Java and MySQL. Implemented CRUD operations and database connectivity.",
    tags: ["Java", "MySQL", "Database Design", "CRUD Operations"],
    liveUrl: "https://hospital-backend-cudq.onrender.com",
    githubUrl: "#",
  }
];

export default function Projects() {
  return (
    <section id="projects" className="section-padding">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        className={styles.header}
      >
        <h2 className="heading-md">
          Featured <span className="text-gradient">Projects</span>
        </h2>
        <p className="text-body">A selection of my recent work in AI and software development.</p>
      </motion.div>

      <div className={styles.grid}>
        {projects.map((project, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: idx * 0.2, duration: 0.6 }}
            className={`glass-panel ${styles.projectCard}`}
          >
            <div className={styles.cardContent}>
              <h3 className={styles.projectTitle}>{project.title}</h3>
              <p className={styles.projectDesc}>{project.description}</p>
              
              <div className={styles.tagsContainer}>
                {project.tags.map(tag => (
                  <span key={tag} className={styles.tag}>{tag}</span>
                ))}
              </div>
            </div>
            
            <div className={styles.cardFooter}>
              <a href={project.liveUrl} target="_blank" rel="noreferrer" className={styles.actionBtn}>
                <ExternalLink size={18} />
                <span>Live Demo</span>
              </a>
              <a href={project.githubUrl} target="_blank" rel="noreferrer" className={styles.actionBtn}>
                <Github size={18} />
                <span>Source Code</span>
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
