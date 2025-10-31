import { useState, useEffect } from 'react';
import api from '../services/api';

function Products() {
  const [produits, setProduits] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProduits();
  }, []);

  const fetchProduits = async () => {
    try {
      const response = await api.get('/produits/');
      setProduits(response.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const ajouterAuPanier = async (produitId) => {
    try {
      await api.post('/panier/', {
        produit: produitId,
        quantite: 1
      });
      alert('Produit ajouté au panier !');
    } catch (err) {
      alert('Erreur : Connectez-vous pour ajouter au panier');
    }
  };

  if (loading) return <p style={styles.loading}>Chargement...</p>;

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Nos Produits</h2>
      <div style={styles.grid}>
        {produits.map(produit => (
          <div key={produit.id} style={styles.card}>
            <img 
               src={produit.image ? `http://localhost:8001${produit.image}` : 'https://via.placeholder.com/300'} 
              alt={produit.nom}
              style={styles.image}
            />
            <h3 style={styles.productName}>{produit.nom}</h3>
            <p style={styles.brand}>{produit.marque}</p>
            <p style={styles.price}>{produit.prix}Franc.CFA</p>
            <button 
              onClick={() => ajouterAuPanier(produit.id)}
              style={styles.button}
            >
              Ajouter au panier
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: '2rem',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  title: {
    textAlign: 'center',
    marginBottom: '2rem',
    fontSize: '2rem',
  },
  loading: {
    textAlign: 'center',
    padding: '2rem',
    fontSize: '1.2rem',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
    gap: '2rem',
  },
  card: {
    backgroundColor: 'white',
    borderRadius: '8px',
    padding: '1rem',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    transition: 'transform 0.3s',
  },
  image: {
    width: '100%',
    height: '200px',
    objectFit: 'cover',
    borderRadius: '8px',
    marginBottom: '1rem',
  },
  productName: {
    fontSize: '1.2rem',
    marginBottom: '0.5rem',
  },
  brand: {
    color: '#666',
    marginBottom: '0.5rem',
  },
  price: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    color: '#007bff',
    marginBottom: '1rem',
  },
  button: {
    width: '100%',
    padding: '0.8rem',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '1rem',
    fontWeight: 'bold',
  },
};

export default Products;