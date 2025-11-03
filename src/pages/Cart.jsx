import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Typography, TextField, Button, Paper, Divider, Snackbar, Alert, Slide } from '@mui/material';
import api from '../services/api';

// Fonction de transition pour la Snackbar
function SlideTransition(props) {
  return <Slide {...props} direction="up" />;
}

function Cart() {
  const [panier, setPanier] = useState([]);
  const [adresse, setAdresse] = useState('');
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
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
      setSnackbar({ open: true, message: 'Produit supprimé du panier', severity: 'success' });
    } catch (err) {
      setSnackbar({ open: true, message: 'Erreur lors de la suppression', severity: 'error' });
    }
  };

  const passerCommande = async () => {
    if (!adresse) {
      setSnackbar({ open: true, message: 'Veuillez entrer une adresse de livraison', severity: 'error' });
      return;
    }

    try {
      await api.post('/commandes/creer_depuis_panier/', { adresse_livraison: adresse });
      setSnackbar({ open: true, message: 'Commande passée avec succès !', severity: 'success' });
      navigate('/');
    } catch (err) {
      setSnackbar({ open: true, message: 'Erreur lors de la commande', severity: 'error' });
    }
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const total = panier.reduce((sum, item) => sum + (item.produit_details.prix * item.quantite), 0);

  return (
    <Box sx={{ p: 4, maxWidth: 800, mx: 'auto' }}>
      <Typography variant="h4" align="center" gutterBottom>
        Mon Panier
      </Typography>

      {panier.length === 0 ? (
        <Typography variant="body1" align="center" color="text.secondary">
          Votre panier est vide
        </Typography>
      ) : (
        <>
          {panier.map(item => (
            <Paper key={item.id} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 2, mb: 2 }} elevation={3}>
              <Box>
                <Typography variant="h6">{item.produit_details.nom}</Typography>
                <Typography>Prix: {item.produit_details.prix}FrancCFA</Typography>
                <Typography>Quantité: {item.quantite}</Typography>
              </Box>
              <Button variant="contained" color="error" onClick={() => supprimerDuPanier(item.id)}>
                Supprimer
              </Button>
            </Paper>
          ))}

          <Divider sx={{ my: 2 }} />

          <Typography variant="h5" align="right" sx={{ mb: 2 }}>
            Total: {total.toFixed(2)}FrancCFA
          </Typography>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <TextField label="Adresse de livraison" value={adresse} onChange={(e) => setAdresse(e.target.value)} fullWidth />
            <Button variant="contained" color="success" size="large" onClick={passerCommande}>
              Commander
            </Button>
          </Box>
        </>
      )}

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        TransitionComponent={SlideTransition} // Animation slide
      >
        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default Cart;
