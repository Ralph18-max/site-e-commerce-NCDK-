import { Link } from 'react-router-dom';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        {/* Section 1 : À propos */}
        <div style={styles.section}>
          <h3 style={styles.title}>NCDK E-commerce</h3>
          <p style={styles.text}>
            Votre marketplace de confiance pour acheter et vendre des produits de qualité.
          </p>
        </div>

        {/* Section 2 : Liens rapides */}
        <div style={styles.section}>
          <h4 style={styles.subtitle}>Liens rapides</h4>
          <ul style={styles.list}>
            <li><Link to="/" style={styles.link}>Accueil</Link></li>
            <li><Link to="/products" style={styles.link}>Produits</Link></li>
            <li><Link to="/register" style={styles.link}>Devenir vendeur</Link></li>
          </ul>
        </div>

        {/* Section 3 : Support */}
        <div style={styles.section}>
          <h4 style={styles.subtitle}>Support</h4>
          <ul style={styles.list}>
            <li><a href="#" style={styles.link}>FAQ</a></li>
            <li><a href="#" style={styles.link}>Contact</a></li>
            <li><a href="#" style={styles.link}>Conditions d'utilisation</a></li>
          </ul>
        </div>

        {/* Section 4 : Réseaux sociaux */}
        <div style={styles.section}>
          <h4 style={styles.subtitle}>Suivez-nous</h4>
          <div style={styles.socialLinks}>
            <a href="#" style={styles.socialLink}>📘 Facebook</a>
            <a href="#" style={styles.socialLink}>📷 Instagram</a>
            <a href="#" style={styles.socialLink}>🐦 Twitter</a>
            <a href="#" style={styles.socialLink}>💼 LinkedIn</a>
          </div>
        </div>
      </div>

      {/* Barre de copyright */}
      <div style={styles.copyright}>
        <p>© {currentYear} NCDK E-commerce. Tous droits réservés.</p>
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    backgroundColor: '#1a1a1a',
    color: '#fff',
    paddingTop: '3rem',
    marginTop: 'auto',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 2rem',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '2rem',
  },
  section: {
    marginBottom: '2rem',
  },
  title: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    marginBottom: '1rem',
    color: '#fff',
  },
  subtitle: {
    fontSize: '1.2rem',
    fontWeight: '600',
    marginBottom: '1rem',
    color: '#fff',
  },
  text: {
    color: '#b0b0b0',
    lineHeight: '1.6',
    fontSize: '0.95rem',
  },
  list: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
  },
  link: {
    color: '#b0b0b0',
    textDecoration: 'none',
    display: 'block',
    marginBottom: '0.5rem',
    transition: 'color 0.3s',
    fontSize: '0.95rem',
  },
  socialLinks: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  socialLink: {
    color: '#b0b0b0',
    textDecoration: 'none',
    fontSize: '0.95rem',
    transition: 'color 0.3s',
  },
  copyright: {
    backgroundColor: '#111',
    textAlign: 'center',
    padding: '1.5rem 2rem',
    marginTop: '2rem',
    borderTop: '1px solid #333',
  },
};

export default Footer;