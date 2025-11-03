import { useState, useEffect } from 'react';
import api from '../services/api';
import {
  Box,
  Typography,
  TextField,
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Paper,
  Stack,
  Snackbar,
  Alert,
  Grow,
  Fade
} from '@mui/material';

function VendorDashboard() {
  const [produits, setProduits] = useState([]);
  const [categories, setCategories] = useState([]);
  const [commandes, setCommandes] = useState([]);
  const [formData, setFormData] = useState({
    nom: '',
    description: '',
    prix: '',
    marque: '',
    stock: '',
    categorie: '',
    image_file: null
  });
  const [message, setMessage] = useState({ text: '', severity: 'success' });
  const [showForm, setShowForm] = useState(false);
  const [showTitle, setShowTitle] = useState(false);
  const [activeTab, setActiveTab] = useState('produits'); // produits ou commandes

  useEffect(() => {
    fetchMesProduits();
    fetchCategories();
    fetchCommandes();
    setTimeout(() => setShowTitle(true), 300);
    setTimeout(() => setShowForm(true), 600);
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

  const fetchCommandes = async () => {
    try {
      const response = await api.get('/commandes/');
      setCommandes(response.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      setFormData({ ...formData, [name]: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = new FormData();
      data.append('nom', formData.nom);
      data.append('description', formData.description);
      data.append('prix', formData.prix);
      data.append('marque', formData.marque);
      data.append('stock', formData.stock);
      data.append('categorie', formData.categorie);
      if (formData.image_file) data.append('image', formData.image_file);

      await api.post('/produits/', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      setMessage({ text: 'Produit ajouté !', severity: 'success' });
      setFormData({
        nom: '',
        description: '',
        prix: '',
        marque: '',
        stock: '',
        categorie: '',
        image_file: null
      });
      fetchMesProduits();
    } catch (err) {
      setMessage({ text: "Erreur lors de l'ajout", severity: 'error' });
    }
  };

  const supprimerProduit = async (id) => {
    if (window.confirm('Supprimer ce produit ?')) {
      try {
        await api.delete(`/produits/${id}/`);
        setMessage({ text: 'Produit supprimé', severity: 'success' });
        fetchMesProduits();
      } catch (err) {
        setMessage({ text: "Erreur lors de la suppression", severity: 'error' });
      }
    }
  };

  return (
    <Box sx={{ p: 3, maxWidth: 1000, mx: 'auto' }}>
      <Fade in={showTitle} timeout={1000}>
        <Typography variant="h4" gutterBottom align="center">
          Dashboard Vendeur
        </Typography>
      </Fade>

      {/* Onglets */}
      <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mb: 3 }}>
        <Button
          variant={activeTab === 'produits' ? 'contained' : 'outlined'}
          onClick={() => setActiveTab('produits')}
        >
          Produits
        </Button>
        <Button
          variant={activeTab === 'commandes' ? 'contained' : 'outlined'}
          onClick={() => setActiveTab('commandes')}
        >
          Commandes
        </Button>
      </Box>

      {/* Onglet Produits */}
      {activeTab === 'produits' && (
        <Grow in={showForm} timeout={1000}>
          <Paper sx={{ p: 3, mb: 4 }}>
            <Typography variant="h5" gutterBottom>
              Ajouter un produit
            </Typography>
            <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <TextField label="Nom du produit" name="nom" value={formData.nom} onChange={handleChange} required />
              <TextField label="Description" name="description" value={formData.description} onChange={handleChange} required multiline minRows={4} />
              <TextField label="Prix" name="prix" type="number" value={formData.prix} onChange={handleChange} required inputProps={{ step: 0.01 }} />
              <TextField label="Marque" name="marque" value={formData.marque} onChange={handleChange} required />
              <TextField label="Stock" name="stock" type="number" value={formData.stock} onChange={handleChange} required />
              <FormControl fullWidth>
                <InputLabel>Categorie</InputLabel>
                <Select name="categorie" value={formData.categorie} onChange={handleChange} required>
                  <MenuItem value=""><em>Sélectionner une catégorie</em></MenuItem>
                  {categories.map(cat => (
                    <MenuItem key={cat.id} value={cat.id}>{cat.nom}</MenuItem>
                  ))}
                </Select>
              </FormControl>

              <Button variant="outlined" component="label">
                Choisir une image
                <input type="file" hidden name="image_file" accept="image/*" onChange={handleChange} />
              </Button>

              {formData.image_file && (
                <Box sx={{ mt: 2, mb: 2 }}>
                  <Typography variant="body2">Aperçu de l'image :</Typography>
                  <img
                    src={URL.createObjectURL(formData.image_file)}
                    alt="Aperçu"
                    style={{ maxWidth: '100%', maxHeight: 200, borderRadius: 8 }}
                  />
                </Box>
              )}

              <Button type="submit" variant="contained" color="primary" size="large"
                sx={{ fontWeight: 'bold', transition: 'transform 0.3s', '&:hover': { transform: 'scale(1.05)' } }}
              >
                Ajouter le produit
              </Button>
            </Box>
          </Paper>
        </Grow>
      )}

      {/* Onglet Commandes */}
      {activeTab === 'commandes' && (
        <Paper sx={{ p: 3, mb: 4 }}>
          <Typography variant="h5" gutterBottom>
            Commandes reçues
          </Typography>
          <Stack spacing={2}>
            {commandes.length === 0 ? (
              <Typography>Aucune commande pour le moment.</Typography>
            ) : (
              commandes.map(cmd => (
                <Paper key={cmd.id} sx={{ p: 2 }}>
                  <Typography><strong>Client :</strong> {cmd.client_username}</Typography>
                  <Typography><strong>Adresse :</strong> {cmd.adresse_livraison}</Typography>
                  <Typography><strong>Produits :</strong></Typography>
                  <ul>
                    {cmd.produits.map((p, i) => (
                      <li key={i}>{p.nom} x {p.quantite}</li>
                    ))}
                  </ul>
                  <Typography><strong>Total :</strong> {cmd.total} FrancCFA</Typography>
                </Paper>
              ))
            )}
          </Stack>
        </Paper>
      )}

      <Stack spacing={2}>
        {activeTab === 'produits' && produits.map(produit => (
          <Paper key={produit.id} sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Box>
              {produit.image && (
                <img
                  src={`http://localhost:8001${produit.image}`}
                  alt={produit.nom}
                  style={{ maxWidth: 150, maxHeight: 150, marginBottom: 10, borderRadius: 4 }}
                />
              )}
              <Typography variant="h6">{produit.nom}</Typography>
              <Typography>Prix: {produit.prix} FrancCFA</Typography>
              <Typography>Stock: {produit.stock}</Typography>
            </Box>
            <Button variant="contained" color="error" onClick={() => supprimerProduit(produit.id)}
              sx={{ transition: 'transform 0.3s', '&:hover': { transform: 'scale(1.05)' } }}
            >
              Supprimer
            </Button>
          </Paper>
        ))}
      </Stack>

      <Snackbar
        open={!!message.text}
        autoHideDuration={4000}
        onClose={() => setMessage({ text: '', severity: 'success' })}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert onClose={() => setMessage({ text: '', severity: 'success' })} severity={message.severity} sx={{ width: '100%' }}>
          {message.text}
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default VendorDashboard;
