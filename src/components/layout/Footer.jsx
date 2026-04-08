export default function Footer() {
  return (
    <footer style={{
      padding: '2rem 5%',
      borderTop: '1px solid var(--glass-border)',
      textAlign: 'center',
      color: 'var(--text-secondary)',
      fontSize: '0.9rem'
    }}>
      <p style={{ marginBottom: '0.5rem' }}>
        © {new Date().getFullYear()} Ritesh Bhaskar. All Rights Reserved.
      </p>
      <p>
        Designed with passion for AI & ML
      </p>
    </footer>
  );
}
