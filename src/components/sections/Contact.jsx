import { motion } from 'framer-motion';
import { useState } from 'react';
import { Mail, Phone, Send } from 'lucide-react';
import { FaGithub as Github, FaLinkedin as Linkedin } from 'react-icons/fa';
import styles from './Contact.module.css';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    setStatus('loading');
    
    // Replace this with your Web3Forms Access Key
    // Get one for free at https://web3forms.com/
    const ACCESS_KEY = "5589fe14-518b-42f6-be2f-cbd81aaf8277"; 
    
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          ...formData
        }),
      });
      const result = await res.json();
      if (result.success) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setStatus('idle'), 5000); // Reset after 5s
      } else {
        setStatus('error');
      }
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className={`section-padding ${styles.contactSection}`}>
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        className={styles.header}
      >
        <h2 className="heading-md">
          Get In <span className="text-gradient">Touch</span>
        </h2>
        <p className="text-body">Have a question or want to work together? Let's connect.</p>
      </motion.div>

      <div className={styles.container}>
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className={styles.contactInfo}
        >
          <h3 className={styles.infoTitle}>Contact Information</h3>
          <p className={styles.infoDesc}>
            Feel free to reach out through any of these channels. I typically respond within 24 hours.
          </p>

          <div className={styles.infoList}>
            <div className={styles.infoItem}>
              <div className={styles.iconBox}><Phone size={20} /></div>
              <div>
                <h4>Phone</h4>
                <p>8414987755</p>
              </div>
            </div>
            
            <div className={styles.infoItem}>
              <div className={styles.iconBox}><Mail size={20} /></div>
              <div>
                <h4>Email</h4>
                <p>riteshbhaskarr01@email.com</p>
              </div>
            </div>
          </div>

          <div className={styles.socials}>
            <a href="https://github.com/RiteshBhaskar" target="_blank" rel="noreferrer" className={styles.socialLink}>
              <Github size={22} />
            </a>
            <a href="https://linkedin.com/in/ritesh-bhaskar-b90149236" target="_blank" rel="noreferrer" className={styles.socialLink}>
              <Linkedin size={22} />
            </a>
          </div>
        </motion.div>

        <motion.form 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className={`glass-panel ${styles.form}`}
          onSubmit={handleSubmit}
        >
          <div className={styles.inputGroup}>
            <label htmlFor="name">Name</label>
            <input 
              type="text" 
              id="name" 
              placeholder="John Doe" 
              className={styles.input} 
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              required
            />
          </div>
          
          <div className={styles.inputGroup}>
            <label htmlFor="email">Email</label>
            <input 
              type="email" 
              id="email" 
              placeholder="john@example.com" 
              className={styles.input} 
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              required
            />
          </div>
          
          <div className={styles.inputGroup}>
            <label htmlFor="message">Message</label>
            <textarea 
              id="message" 
              rows="5" 
              placeholder="Your message..." 
              className={styles.input}
              value={formData.message}
              onChange={(e) => setFormData({...formData, message: e.target.value})}
              required
            ></textarea>
          </div>
          
          <button type="submit" className={styles.submitBtn} disabled={status === 'loading'}>
            <span>{status === 'loading' ? 'Sending...' : status === 'success' ? 'Message Sent!' : 'Send Message'}</span>
            <Send size={18} />
          </button>

          {status === 'error' && (
            <p style={{ color: '#ff4a4a', fontSize: '0.9rem', marginTop: '1rem', textAlign: 'center' }}>
              Something went wrong. Please check your Access Key.
            </p>
          )}
          {status === 'success' && (
            <p style={{ color: '#00f0ff', fontSize: '0.9rem', marginTop: '1rem', textAlign: 'center' }}>
              Thank you for reaching out! I'll get back to you soon.
            </p>
          )}
        </motion.form>
      </div>
    </section>
  );
}
