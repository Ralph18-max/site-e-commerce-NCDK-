import { useState, useEffect } from 'react';
import {
  Container,
  Grid,
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Typography,
  Button,
  Box,
  Chip,
  Skeleton,
  Alert,
  TextField,
  InputAdornment,
  IconButton,
  Snackbar,
  Fade,
} from '@mui/material';
import {
  AddShoppingCart,
  Search,
} from '@mui/icons-material';
import api from '../services/api';

function Products() {
  const [produits, setProduits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [snackbar, setSnackbar] = useState({ open: false, message: '' });

  useEffect(() => {
    fetchProduits();
  }, []);

  const fetchProduits = async () => {
    try {
      const response = await api.get('/produits/');
      setProduits(response.data);
      setLoading(false);
    } catch (err) {
      setError('Erreur lors du chargement des produits');
      setLoading(false);
    }
  };

  const ajouterAuPanier = async (produitId) => {
    try {
      await api.post('/panier/', { produit: produitId, quantite: 1 });
      setSnackbar({ open: true, message: '✅ Produit ajouté au panier !' });
    } catch (err) {
      setSnackbar({ open: true, message: '❌ Connectez-vous pour ajouter au panier' });
    }
  };

  const filteredProducts = produits.filter((produit) =>
    produit.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
    produit.marque.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (error) {
    return (
      <Container maxWidth="xl" sx={{ py: 8 }}>
        <Alert severity="error" sx={{ borderRadius: 2 }}>
          {error}
        </Alert>
      </Container>
    );
  }

  return (
    <Box sx={{  background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.05) 0%, rgba(236, 72, 153, 0.05) 100%)', minHeight: 'calc(100vh - 200px)' }}>
      <Container maxWidth="xl" sx={{ py: 8 }}>
        {/* Header */}
        <Box mb={6}>
          <Typography
            variant="h3"
            fontWeight={800}
            gutterBottom
            sx={{
              background: 'linear-gradient(135deg, #8b5e34, #cfa570)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            🛍️ Nos Produits
          </Typography>
          <Typography variant="h6" color="text.secondary" gutterBottom>
            Découvrez notre sélection premium
          </Typography>

          {/* Search Bar */}
          <TextField
            fullWidth
            placeholder="Rechercher un produit..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            sx={{ mt: 3, maxWidth: 600 }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search sx={{ color: '#8b5e34' }} />
                </InputAdornment>
              ),
              endAdornment: searchTerm && (
                <InputAdornment position="end">
                  <IconButton size="small" onClick={() => setSearchTerm('')}>
                    ✕
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
        </Box>

        {/* Products Grid */}
        {loading ? (
          <Grid container spacing={3}>
            {[...Array(6)].map((_, i) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={i}>
                <Card>
                  <Skeleton variant="rectangular" height={250} />
                  <CardContent>
                    <Skeleton variant="text" height={40} />
                    <Skeleton variant="text" height={30} />
                    <Skeleton variant="text" height={30} />
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        ) : filteredProducts.length === 0 ? (
          <Box textAlign="center" py={10}>
            <Typography variant="h4" gutterBottom>🔍</Typography>
            <Typography variant="h6" color="text.secondary">Aucun produit trouvé</Typography>
          </Box>
        ) : (
          <Grid container spacing={3}>
            {filteredProducts.map((produit, index) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={produit.id}>
                <Fade in timeout={300 + index * 100}>
                  <Card
                    sx={{
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      position: 'relative',
                      overflow: 'visible',
                      transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                      '&:hover': {
                        transform: 'translateY(-12px)',
                        '& .product-image': {
                          transform: 'scale(1.1)',
                        },
                        boxShadow: '0 20px 40px rgba(171,120,70,0.2)',
                      },
                    }}
                  >
                    {/* Stock Badge */}
                    {produit.stock > 0 && (
                      <Chip
                        label={`${produit.stock} en stock`}
                        size="small"
                        sx={{
                          position: 'absolute',
                          top: 12,
                          right: 12,
                          zIndex: 1,
                          fontWeight: 600,
                          backgroundColor: 'rgba(171,120,70,0.2)',
                          color: '#8b5e34',
                        }}
                      />
                    )}

                    {/* Image */}
                    <Box sx={{ overflow: 'hidden', position: 'relative', paddingTop: '75%' }}>
                      <CardMedia
                        component="img"
                        image={
                          produit.image
                            ? `http://localhost:8001${produit.image}`
                            : 'https://via.placeholder.com/400x300?text=Pas+d%27image'
                        }
                        alt={produit.nom}
                        className="product-image"
                        sx={{
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          transition: 'transform 0.4s',
                        }}
                      />
                    </Box>

                    <CardContent sx={{ flexGrow: 1, pb: 1 }}>
                      <Typography
                        variant="h6"
                        fontWeight={700}
                        gutterBottom
                        sx={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}
                      >
                        {produit.nom}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" gutterBottom>
                        {produit.marque}
                      </Typography>
                      <Box mt={2}>
                        <Typography
                          variant="h5"
                          fontWeight={900}
                          sx={{
                            background: 'linear-gradient(135deg, #8b5e34, #cfa570)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                          }}
                        >
                          {produit.prix}€
                        </Typography>
                      </Box>
                    </CardContent>

                    <CardActions sx={{ p: 2, pt: 0 }}>
                      <Button
                        fullWidth
                        variant="contained"
                        startIcon={<AddShoppingCart />}
                        onClick={() => ajouterAuPanier(produit.id)}
                        disabled={produit.stock === 0}
                        sx={{
                          borderRadius: 3,
                          py: 1.5,
                          fontSize: '0.95rem',
                          fontWeight: 600,
                          background: produit.stock > 0
                            ? 'linear-gradient(135deg, #8b5e34, #cfa570)'
                            : 'grey.700',
                        }}
                      >
                        {produit.stock === 0 ? 'Rupture de stock' : 'Ajouter au panier'}
                      </Button>
                    </CardActions>
                  </Card>
                </Fade>
              </Grid>
            ))}
          </Grid>
        )}
      </Container>

      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        message={snackbar.message}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      />
    </Box>
  );
}

export default Products;
