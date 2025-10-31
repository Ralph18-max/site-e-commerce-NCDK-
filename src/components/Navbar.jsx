import { Link } from 'react-router-dom';

function Navbar() {
  const token = localStorage.getItem('token');
  const userType = localStorage.getItem('user_type');
  const username = localStorage.getItem('username');
  
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('refresh');
    localStorage.removeItem('user_type');
    localStorage.removeItem('username');
    window.location.href = '/';
  };

  return (
    <nav style={styles.nav}>
      <h1 style={styles.logo}>NCDK</h1>
      
      <div style={styles.links}>
        <Link to="/" style={styles.link}> Accueil</Link>
        <Link to="/products" style={styles.link}> Produits</Link>
        
        {token ? (
          <>
            {/* Menu pour VISITEUR */}
            {userType === 'visiteur' && (
              <>
                <Link to="/cart" style={styles.link}> Panier</Link>
              </>
            )}
            
            {/* Menu pour VENDEUR */}
            {userType === 'vendeur' && (
              <>
                <Link to="/vendor" style={styles.link}>Dashboard Vendeur</Link>
              </>
            )}
            
            {/* Infos utilisateur */}
            <span style={styles.username}>
               {username} ({userType})
            </span>
            
            <button onClick={handleLogout} style={styles.button}>
              Déconnexion
            </button>
          </>
        ) : (
          <>
            <Link to="/login" style={styles.link}>Connexion</Link>
            <Link to="/register" style={styles.link}> Inscription</Link>
          </>
        )}
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1rem 2rem',
    backgroundColor: '#333',
    color: 'white',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  },
  logo: {
    margin: 0,
    fontSize: '1.5rem',
    fontWeight: 'bold',
  },
  links: {
    display: 'flex',
    gap: '1.5rem',
    alignItems: 'center',
  },
  link: {
    color: 'white',
    textDecoration: 'none',
    fontSize: '1rem',
    transition: 'color 0.3s',
  },
  username: {
    color: '#ffeb3b',
    fontSize: '0.9rem',
    fontWeight: '500',
    padding: '0.5rem 1rem',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: '20px',
  },
  button: {
    padding: '0.5rem 1rem',
    backgroundColor: '#ff4444',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '0.9rem',
    fontWeight: '600',
    transition: 'background-color 0.3s',
  },
};

export default Navbar;