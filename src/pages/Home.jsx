import { Link } from 'react-router-dom';

function Home() {
  return (
    <div style={styles.container}>
      <h1>Bienvenue sur NCDK </h1>
      <p>Votre plateforme de vente en ligne <br />pour une meilleure expérience incrivez vous</p>
      
      <div style={styles.buttons}>
        <Link to="/products" style={styles.button}>
          Voir les produits
        </Link>
        <Link to="/register" style={{...styles.button, backgroundColor: '#28a745'}}>
          Créer un compte
        </Link>
      </div>
    </div>
  );
}

const styles = {
  container: {
    textAlign: 'center',
    padding: '3rem',
  },
  buttons: {
    marginTop: '2rem',
    display: 'flex',
    gap: '1rem',
    justifyContent: 'center',
  },
  button: {
    padding: '1rem 2rem',
    backgroundColor: '#007bff',
    color: 'white',
    textDecoration: 'none',
    borderRadius: '5px',
  },
};

export default Home;