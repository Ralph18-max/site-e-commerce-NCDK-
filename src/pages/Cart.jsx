import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Grid,
  IconButton,
  TextField,
  Divider,
  CircularProgress,
  Paper,
  Avatar,
  Chip,
} from '@mui/material';
import { Delete, ShoppingCart, CheckCircle } from '@mui/icons-material';
import api from '../services/api';

function Cart() {
  const [panier, setPanier] = useState([]);
  const [adresse, setAdresse] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchPanier();
  }, []);

  const fetchPanier = async () => {
    try {
      const response = await api.get('/panier/');
      setPanier(response.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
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
    if (!adresse.trim()) {
      alert('Veuillez entrer une adresse de livraison');
      return;
    }

    setSubmitting(true);
    try {
      await api.post('/commandes/creer_depuis_panier/', {
        adresse_livraison: adresse,
      });
      navigate('/orders');
    } catch (err) {
      alert('Erreur lors de la commande');
      setSubmitting(false);
    }
  };

  const total = panier.reduce(
    (sum, item) => sum + item.produit_details.prix * item.quantite,
    0
  );

  if (loading) {
    return (
      <Box
        sx={{
          minHeight: 'calc(100vh - 200px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <CircularProgress size={60} thickness={4} />
      </Box>
    );
  }

  return (
    <Box
      sx={{
        background: 'linear-gradient(180deg, #fff8f0 0%, #c6a77d 100%)',
        minHeight: 'calc(100vh - 200px)',
        py: 8,
      }}
    >
      <Container maxWidth="lg">
        {/* Header */}
        <Box mb={6}>
          <Typography
            variant="h3"
            fontWeight={800}
            gutterBottom
            sx={{
              background: 'linear-gradient(135deg, #6b4423, #b87333)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            🛒 Mon Panier
          </Typography>
          <Typography variant="h6" color="text.secondary">
            {panier.length} article{panier.length > 1 ? 's' : ''}
          </Typography>
        </Box>

        {panier.length === 0 ? (
          <Card
            sx={{
              textAlign: 'center',
              py: 10,
              backdropFilter: 'blur(10px)',
              background: 'rgba(255,255,255,0.7)',
              boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
            }}
          >
            <CardContent>
              <ShoppingCart sx={{ fontSize: 100, color: '#6b4423', mb: 3 }} />
              <Typography variant="h5" fontWeight={700} gutterBottom>
                Votre panier est vide
              </Typography>
              <Typography variant="body1" color="text.secondary" paragraph>
                Ajoutez des produits pour commencer vos achats
              </Typography>
              <Button
                variant="contained"
                size="large"
                onClick={() => navigate('/products')}
                sx={{
                  mt: 2,
                  borderRadius: 3,
                  background: 'linear-gradient(135deg, #6b4423, #b87333)',
                  '&:hover': { background: 'linear-gradient(135deg, #b87333, #6b4423)' },
                }}
              >
                Découvrir les produits
              </Button>
            </CardContent>
          </Card>
        ) : (
          <Grid container spacing={4}>
            {/* Items List */}
            <Grid item xs={12} md={8}>
              {panier.map((item) => (
                <Card
                  key={item.id}
                  sx={{
                    mb: 2,
                    backdropFilter: 'blur(12px)',
                    background: 'rgba(255,255,255,0.6)',
                    boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
                    borderRadius: 3,
                  }}
                >
                  <CardContent>
                    <Grid container spacing={2} alignItems="center">
                      <Grid item xs={3} sm={2}>
                        <Avatar
                          src={
                            item.produit_details.image
                              ? `http://localhost:8001${item.produit_details.image}`
                              : 'https://via.placeholder.com/100'
                          }
                          variant="rounded"
                          sx={{ width: 80, height: 80 }}
                        />
                      </Grid>

                      <Grid item xs={6} sm={7}>
                        <Typography variant="h6" fontWeight={700}>
                          {item.produit_details.nom}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {item.produit_details.marque}
                        </Typography>
                        <Chip
                          label={`Quantité: ${item.quantite}`}
                          size="small"
                          sx={{
                            mt: 1,
                            background: 'rgba(107,68,35,0.1)',
                            color: '#6b4423',
                          }}
                        />
                      </Grid>

                      <Grid item xs={3} sm={3} textAlign="right">
                        <Typography
                          variant="h6"
                          fontWeight={900}
                          sx={{
                            background: 'linear-gradient(135deg, #6b4423, #b87333)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            mb: 1,
                          }}
                        >
                          {(item.produit_details.prix * item.quantite).toFixed(2)}€
                        </Typography>
                        <IconButton
                          size="small"
                          color="error"
                          onClick={() => supprimerDuPanier(item.id)}
                        >
                          <Delete />
                        </IconButton>
                      </Grid>
                    </Grid>
                  </CardContent>
                </Card>
              ))}
            </Grid>

            {/* Summary */}
            <Grid item xs={12} md={4}>
              <Paper
                sx={{
                  p: 3,
                  borderRadius: 4,
                  backdropFilter: 'blur(10px)',
                  background: 'rgba(255,255,255,0.6)',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                  position: 'sticky',
                  top: 100,
                }}
              >
                <Typography variant="h5" fontWeight={700} gutterBottom>
                  Récapitulatif
                </Typography>
                <Divider sx={{ my: 2 }} />

                <Box mb={3}>
                  <Box display="flex" justifyContent="space-between" mb={1}>
                    <Typography color="text.secondary">Sous-total</Typography>
                    <Typography fontWeight={600}>{total.toFixed(2)}€</Typography>
                  </Box>
                  <Box display="flex" justifyContent="space-between" mb={1}>
                    <Typography color="text.secondary">Livraison</Typography>
                    <Typography fontWeight={600}>Gratuite</Typography>
                  </Box>
                </Box>

                <Divider sx={{ my: 2 }} />

                <Box display="flex" justifyContent="space-between" mb={3}>
                  <Typography variant="h6" fontWeight={700}>
                    Total
                  </Typography>
                  <Typography
                    variant="h5"
                    fontWeight={900}
                    sx={{
                      background: 'linear-gradient(135deg, #6b4423, #b87333)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    {total.toFixed(2)}€
                  </Typography>
                </Box>

                <TextField
                  fullWidth
                  label="Adresse de livraison"
                  multiline
                  rows={3}
                  value={adresse}
                  onChange={(e) => setAdresse(e.target.value)}
                  sx={{ mb: 3 }}
                  required
                />

                <Button
                  fullWidth
                  variant="contained"
                  size="large"
                  endIcon={
                    submitting ? <CircularProgress size={20} color="inherit" /> : <CheckCircle />
                  }
                  onClick={passerCommande}
                  disabled={submitting}
                  sx={{
                    py: 1.5,
                    borderRadius: 3,
                    fontSize: '1.1rem',
                    fontWeight: 700,
                    background: 'linear-gradient(135deg, #6b4423, #b87333)',
                    boxShadow: '0 8px 20px rgba(107,68,35,0.3)',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #b87333, #6b4423)',
                    },
                  }}
                >
                  {submitting ? 'Traitement...' : 'Valider la commande'}
                </Button>
              </Paper>
            </Grid>
          </Grid>
        )}
      </Container>
    </Box>
  );
}

export default Cart;
