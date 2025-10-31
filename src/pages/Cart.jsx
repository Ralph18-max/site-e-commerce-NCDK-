import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

function Cart() {
  const [panier, setPanier] = useState([]);
  const [adresse, setAdresse] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchPanier();
  }, []);

  const fetchPanier = async () => {
    try {
      const response = await api.get('/panier/');
      setPanier(response.data);
    } catch (err) {
      console.error(err);
    }
  };

  const supprimerDuPanier = async (id) => {
    try {
      await api.delete(`/panier/${id}/`);
      fetchPanier();
    } catch (err) {
      console.error(err);
    }
  };

  const passerCommande = async () => {
    if (!adresse) {
      alert('Veuillez entrer une adresse de livraison');
      return;
    }

    try {
      await api.post('/commandes/creer_depuis_panier/', {
        adresse_livraison: adresse
      });
      alert('Commande passée avec succès !');
      navigate('/');
    } catch (err) {
      alert('Erreur lors de la commande');
    }
  };

  const total = panier.reduce((sum, item) => 
    sum + (item.produit_details.prix * item.quantite), 0
  );

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Mon Panier</h2>
      {panier.length === 0 ? (
        <p style={styles.empty}>Votre panier est vide</p>
      ) : (
        <>
          {panier.map(item => (
            <div key={item.id} style={styles.item}>
              <div>
                <h3>{item.produit_details.nom}</h3>
                <p>Prix: {item.produit_details.prix}€</p>
                <p>Quantité: {item.quantite}</p>
              </div>
              <button 
                onClick={() => supprimerDuPanier(item.id)}
                style={styles.deleteBtn}
              >
                Supprimer
              </button>
            </div>
          ))}
          
          <h3 style={styles.total}>Total: {total.toFixed(2)}€</h3>
          
          <div style={styles.checkout}>
            <input
              type="text"
              placeholder="Adresse de livraison"
              value={adresse}
              onChange={(e) => setAdresse(e.target.value)}
              style={styles.input}
            />
            <button onClick={passerCommande} style={styles.button}>
              Commander
            </button>
          </div>
        </>
      )}
    </div>
  );
}

const styles = {
  container: {
    padding: '2rem',
    maxWidth: '800px',
    margin: '0 auto',
  },
  title: {
    textAlign: 'center',
    marginBottom: '2rem',
  },
  empty: {
    textAlign: 'center',
    fontSize: '1.2rem',
    color: '#666',
  },
  item: {
    backgroundColor: 'white',
    padding: '1.5rem',
    marginBottom: '1rem',
    borderRadius: '8px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  },
  deleteBtn: {
    padding: '0.5rem 1rem',
    backgroundColor: '#ff4444',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  total: {
    textAlign: 'right',
    marginTop: '2rem',
    fontSize: '1.5rem',
  },
  checkout: {
    marginTop: '2rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  input: {
    padding: '0.8rem',
    fontSize: '1rem',
    borderRadius: '4px',
    border: '1px solid #ddd',
  },
  button: {
    padding: '1rem',
    backgroundColor: '#28a745',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '1rem',
    fontWeight: 'bold',
  },
};

export default Cart;