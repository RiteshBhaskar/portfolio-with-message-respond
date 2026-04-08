import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaGithub as Github, FaStar as Star, FaCodeBranch as Fork } from 'react-icons/fa';
import styles from './GithubRepos.module.css';

export default function GithubRepos() {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://api.github.com/users/RiteshBhaskar/repos?sort=updated&per_page=6')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setRepos(data);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch repos", err);
        setLoading(false);
      });
  }, []);

  if (loading || repos.length === 0) return null;

  return (
    <section id="github-repos" className="section-padding" style={{ paddingTop: '0' }}>
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        className={styles.header}
      >
        <h3 className="heading-md" style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>
          My GitHub <span className="text-gradient">Repositories</span>
        </h3>
        <p className="text-body" style={{ fontSize: '0.95rem' }}>A live feed of my latest code updates from GitHub.</p>
      </motion.div>

      <div className={styles.grid}>
        {repos.map((repo, idx) => (
          <motion.a
            href={repo.html_url}
            target="_blank"
            rel="noreferrer"
            key={repo.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: idx * 0.1, duration: 0.4 }}
            className={`glass-panel ${styles.repoCard}`}
          >
            <div className={styles.cardContent}>
              <h3 className={styles.projectTitle}>
                <Github size={18} /> {repo.name}
              </h3>
              <p className={styles.projectDesc}>
                {repo.description || "No description provided."}
              </p>
              
              <div className={styles.tagsContainer}>
                {repo.language && (
                  <span className={styles.tag}>
                    {repo.language}
                  </span>
                )}
                <span className={styles.stats}>
                  <Star size={12} /> {repo.stargazers_count}
                </span>
                <span className={styles.stats}>
                  <Fork size={12} /> {repo.forks_count}
                </span>
              </div>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
