import { useState, useEffect } from 'react';
import { Box, Typography, Card, CardMedia, CardContent, CardActions, Button, CircularProgress, Grid, Snackbar, Alert } from '@mui/material';
import api from '../services/api';

function Products() {
  const [produits, setProduits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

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
      setSnackbar({ open: true, message: 'Erreur lors du chargement des produits', severity: 'error' });
    }
  };

  const ajouterAuPanier = async (produitId) => {
    try {
      await api.post('/panier/', { produit: produitId, quantite: 1 });
      setSnackbar({ open: true, message: 'Produit ajouté au panier !', severity: 'success' });
    } catch (err) {
      setSnackbar({ open: true, message: 'Erreur : Connectez-vous pour ajouter au panier', severity: 'error' });
    }
  };

  const handleCloseSnackbar = () => setSnackbar({ ...snackbar, open: false });

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '50vh', flexDirection: 'column' }}>
        <CircularProgress />
        <Typography variant="h6" sx={{ mt: 2 }}>Chargement...</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 4, maxWidth: 1200, mx: 'auto' }}>
      <Typography variant="h4" align="center" gutterBottom>
        Nos Produits
      </Typography>

      <Grid container spacing={3}>
        {produits.map((produit) => (
          <Grid item xs={12} sm={6} md={4} key={produit.id}>
            <Card 
              sx={{ 
                transition: 'transform 0.3s, box-shadow 0.3s', 
                '&:hover': { transform: 'scale(1.05)', boxShadow: 6 } 
              }}
            >
              <CardMedia
                component="img"
                height="200"
                image={produit.image ? `http://localhost:8001${produit.image}` : 'https://via.placeholder.com/300'}
                alt={produit.nom}
                sx={{ objectFit: 'cover' }}
              />
              <CardContent>
                <Typography variant="h6">{produit.nom}</Typography>
                <Typography color="text.secondary">{produit.marque}</Typography>
                <Typography variant="h6" color="primary" sx={{ mt: 1 }}>
                  {produit.prix} Franc.CFA
                </Typography>
              </CardContent>
              <CardActions>
                <Button 
                  variant="contained" 
                  color="primary" 
                  fullWidth
                  onClick={() => ajouterAuPanier(produit.id)}
                  sx={{ transition: 'transform 0.2s', '&:hover': { transform: 'scale(1.05)' } }}
                >
                  Ajouter au panier
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Notification */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default Products;
