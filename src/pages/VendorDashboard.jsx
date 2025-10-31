import { useState, useEffect } from 'react';
import api from '../services/api';

function VendorDashboard() {
  const [produits, setProduits] = useState([]);
  const [categories, setCategories] = useState([]);
  const [formData, setFormData] = useState({
    nom: '',
    description: '',
    prix: '',
    marque: '',
    stock: '',
    categorie: '',
    image_url: ''
  });

  useEffect(() => {
    fetchMesProduits();
    fetchCategories();
  }, []);

  const fetchMesProduits = async () => {
    try {
      const response = await api.get('/produits/mes_produits/');
      setProduits(response.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await api.get('/categories/');
      setCategories(response.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/produits/', formData);
      alert('Produit ajouté !');
      setFormData({
        nom: '',
        description: '',
        prix: '',
        marque: '',
        stock: '',
        categorie: '',
        image_url: ''
      });
      fetchMesProduits();
    } catch (err) {
      alert('Erreur lors de l\'ajout');
    }
  };

  const supprimerProduit = async (id) => {
    if (window.confirm('Supprimer ce produit ?')) {
      try {
        await api.delete(`/produits/${id}/`);
        fetchMesProduits();
      } catch (err) {
        console.error(err);
      }
    }
  };

  return (
    <div style={styles.container}>
      <h2>Dashboard Vendeur</h2>
      
      <div style={styles.formContainer}>
        <h3>Ajouter un produit</h3>
        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="text"
            name="nom"
            placeholder="Nom du produit"
            value={formData.nom}
            onChange={handleChange}
            required
            style={styles.input}
          />
          <textarea
            name="description"
            placeholder="Description"
            value={formData.description}
            onChange={handleChange}
            required
            style={{...styles.input, minHeight: '100px'}}
          />
          <input
            type="number"
            name="prix"
            placeholder="Prix"
            value={formData.prix}
            onChange={handleChange}
            step="0.01"
            required
            style={styles.input}
          />
          <input
            type="text"
            name="marque"
            placeholder="Marque"
            value={formData.marque}
            onChange={handleChange}
            required
            style={styles.input}
          />
          <input
            type="number"
            name="stock"
            placeholder="Stock"
            value={formData.stock}
            onChange={handleChange}
            required
            style={styles.input}
          />
          <select
            name="categorie"
            value={formData.categorie}
            onChange={handleChange}
            required
            style={styles.input}
          >
            <option value="">Sélectionner une catégorie</option>
            {categories.map(cat => (
              <option key={cat.id} value={cat.id}>{cat.nom}</option>
            ))}
          </select>
          <input
            type="url"
            name="image_url"
            placeholder="URL de l'image"
            value={formData.image_url}
            onChange={handleChange}
            style={styles.input}
          />
          <button type="submit" style={styles.button}>
            Ajouter le produit
          </button>
        </form>
      </div>

      <div style={styles.productsContainer}>
        <h3>Mes Produits</h3>
        {produits.map(produit => (
          <div key={produit.id} style={styles.productCard}>
            <h4>{produit.nom}</h4>
            <p>Prix: {produit.prix}€</p>
            <p>Stock: {produit.stock}</p>
            <button 
              onClick={() => supprimerProduit(produit.id)}
              style={styles.deleteBtn}
            >
              Supprimer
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
    maxWidth: '1000px',
    margin: '0 auto',
  },
  formContainer: {
    backgroundColor: 'white',
    padding: '2rem',
    borderRadius: '8px',
    marginBottom: '2rem',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  },
  form: {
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
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '1rem',
    fontWeight: 'bold',
  },
  productsContainer: {
    backgroundColor: 'white',
    padding: '2rem',
    borderRadius: '8px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  },
  productCard: {
    padding: '1rem',
    border: '1px solid #ddd',
    borderRadius: '4px',
    marginBottom: '1rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  deleteBtn: {
    padding: '0.5rem 1rem',
    backgroundColor: '#ff4444',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  },
};

export default VendorDashboard;