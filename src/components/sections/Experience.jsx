import { motion } from 'framer-motion';
import { Award, Briefcase } from 'lucide-react';
import styles from './Experience.module.css';

const timelineItems = [
  {
    type: 'internship',
    title: 'Internship in Artificial Intelligence',
    organization: 'JYESTA CORPORATE ENTITY',
    icon: <Briefcase size={20} />,
    link: "https://www.linkedin.com/in/ritesh-bhaskar-b90149236/overlay/Certifications/840717094/treasury/?profileId=ACoAADrA81wB10o30CFjWDD-x5SAuwYgBWxW0N8"
  },
  {
    type: 'certification',
    title: 'AI For Everyone',
    organization: 'by Andrew Ng (Coursera)',
    icon: <Award size={20} />,
    link: "https://www.coursera.org/account/accomplishments/verify/LRRA3SD090AN"
  },
  {
    type: 'certification',
    title: 'Machine Learning Foundations',
    organization: 'AWS Academy Graduate',
    icon: <Award size={20} />,
    link: "https://www.credly.com/badges/df13545c-cffa-4851-82f3-a57ca1b1f865/print"
  }
];

export default function Experience() {
  return (
    <section id="experience" className="section-padding">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        className={styles.header}
      >
        <h2 className="heading-md">
          Experience & <span className="text-gradient">Certifications</span>
        </h2>
        <p className="text-body">My professional journey and continuous learning milestones.</p>
      </motion.div>

      <div className={styles.timeline}>
        {timelineItems.map((item, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className={styles.timelineItem}
          >
            <div className={styles.timelineIcon}>
              {item.icon}
            </div>
            
            <div className={`glass-panel ${styles.timelineContent}`}>
              <h3 className={styles.title}>{item.title}</h3>
              <p className={styles.organization}>{item.organization}</p>
              {item.link && (
                <a href={item.link} target="_blank" rel="noreferrer" className={styles.certLink}>View Certificate</a>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
