import { useState, useEffect } from 'react';
import {
  Container,
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  TextField,
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  IconButton,
  Alert,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  Avatar,
  Stack,
  Divider,
  InputAdornment,
} from '@mui/material';
import {
  Add,
  Delete,
  Image,
  Close,
  CheckCircle,
  Euro,
  Inventory,
  Category,
  Store,
} from '@mui/icons-material';
import api from '../services/api';

function VendorDashboard() {
  const [produits, setProduits] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    nom: '',
    description: '',
    prix: '',
    marque: '',
    stock: '',
    categorie: '',
    image: null,
  });

  useEffect(() => {
    fetchMesProduits();
    fetchCategories();
  }, []);

  const fetchMesProduits = async () => {
    try {
      const response = await api.get('/produits/mes_produits/');
      setProduits(response.data);
      setLoading(false);
    } catch (err) {
      setError('Erreur lors du chargement');
      setLoading(false);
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
    if (e.target.name === 'image') {
      setFormData({ ...formData, image: e.target.files[0] });
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const data = new FormData();
    data.append('nom', formData.nom);
    data.append('description', formData.description);
    data.append('prix', formData.prix);
    data.append('marque', formData.marque);
    data.append('stock', formData.stock);
    data.append('categorie', formData.categorie);
    if (formData.image) data.append('image', formData.image);

    try {
      await api.post('/produits/', data, { headers: { 'Content-Type': 'multipart/form-data' } });
      setSuccess('✅ Produit ajouté avec succès !');
      setFormData({ nom: '', description: '', prix: '', marque: '', stock: '', categorie: '', image: null });
      setDialogOpen(false);
      fetchMesProduits();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('❌ Erreur lors de l\'ajout du produit');
    }
  };

  const supprimerProduit = async (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
      try {
        await api.delete(`/produits/${id}/`);
        fetchMesProduits();
        setSuccess('✅ Produit supprimé');
        setTimeout(() => setSuccess(''), 3000);
      } catch (err) {
        setError('❌ Erreur lors de la suppression');
      }
    }
  };

  const stats = [
    { label: 'Total produits', value: produits.length, icon: <Store />, color: '#8b5e34' },
    { label: 'Stock total', value: produits.reduce((sum, p) => sum + p.stock, 0), icon: <Inventory />, color: '#cfa570' },
    { label: 'Valeur stock', value: `${produits.reduce((sum, p) => sum + p.prix * p.stock, 0).toFixed(0)}€`, icon: <Euro />, color: '#d1a054' },
  ];

  if (loading) {
    return (
      <Box sx={{ minHeight: 'calc(100vh - 200px)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <CircularProgress size={60} thickness={4} />
      </Box>
    );
  }

  return (
    <Box sx={{ background: 'linear-gradient(180deg, #fdf6f0 0%, #f5e6d5 100%)', minHeight: 'calc(100vh - 200px)', py: 8 }}>
      <Container maxWidth="xl">
        {/* Header */}
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={6}>
          <Box>
            <Typography
              variant="h3"
              fontWeight={800}
              gutterBottom
              sx={{ background: 'linear-gradient(135deg, #8b5e34, #cfa570)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
            >
              📊 Dashboard Vendeur
            </Typography>
            <Typography variant="h6" color="text.secondary">
              Gérez vos produits en toute simplicité
            </Typography>
          </Box>
          <Button
            variant="contained"
            size="large"
            startIcon={<Add />}
            onClick={() => setDialogOpen(true)}
            sx={{ borderRadius: 3, px: 4, py: 1.5, fontSize: '1.1rem', fontWeight: 700, background: 'linear-gradient(135deg, #8b5e34, #cfa570)' }}
          >
            Ajouter un produit
          </Button>
        </Box>

        {/* Alerts */}
        {success && <Alert severity="success" sx={{ mb: 3, borderRadius: 2 }}>{success}</Alert>}
        {error && <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>{error}</Alert>}

        {/* Stats Cards */}
        <Grid container spacing={3} mb={6}>
          {stats.map((stat, index) => (
            <Grid item xs={12} sm={4} key={index}>
              <Card sx={{ background: `${stat.color}20`, border: `1px solid ${stat.color}55` }}>
                <CardContent>
                  <Box display="flex" justifyContent="space-between" alignItems="center">
                    <Box>
                      <Typography variant="caption" color="text.secondary">{stat.label}</Typography>
                      <Typography variant="h4" fontWeight={900}>{stat.value}</Typography>
                    </Box>
                    <Avatar sx={{ width: 64, height: 64, bgcolor: `${stat.color}33`, color: stat.color }}>{stat.icon}</Avatar>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Products Table */}
        <Card>
          <CardContent sx={{ p: 0 }}>
            <Box p={3}><Typography variant="h5" fontWeight={700}>Mes Produits ({produits.length})</Typography></Box>
            <Divider />
            {produits.length === 0 ? (
              <Box textAlign="center" py={10}>
                <Store sx={{ fontSize: 80, color: 'text.secondary', mb: 2 }} />
                <Typography variant="h6" color="text.secondary">Aucun produit pour le moment</Typography>
                <Button variant="contained" startIcon={<Add />} onClick={() => setDialogOpen(true)} sx={{ mt: 3, borderRadius: 3 }}>Ajouter votre premier produit</Button>
              </Box>
            ) : (
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell sx={{ fontWeight: 700 }}>Image</TableCell>
                      <TableCell sx={{ fontWeight: 700 }}>Nom</TableCell>
                      <TableCell sx={{ fontWeight: 700 }}>Marque</TableCell>
                      <TableCell sx={{ fontWeight: 700 }}>Prix</TableCell>
                      <TableCell sx={{ fontWeight: 700 }}>Stock</TableCell>
                      <TableCell sx={{ fontWeight: 700 }}>Catégorie</TableCell>
                      <TableCell align="center" sx={{ fontWeight: 700 }}>Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {produits.map((produit) => (
                      <TableRow key={produit.id} hover>
                        <TableCell>
                          <Avatar src={produit.image ? `http://localhost:8001${produit.image}` : undefined} variant="rounded" sx={{ width: 60, height: 60 }}>
                            {!produit.image && <Image />}
                          </Avatar>
                        </TableCell>
                        <TableCell><Typography fontWeight={600}>{produit.nom}</Typography></TableCell>
                        <TableCell>{produit.marque}</TableCell>
                        <TableCell><Typography fontWeight={700} color="#8b5e34">{produit.prix}€</Typography></TableCell>
                        <TableCell><Chip label={produit.stock} size="small" color={produit.stock > 10 ? 'success' : 'warning'} /></TableCell>
                        <TableCell><Chip label={produit.categorie_nom} size="small" /></TableCell>
                        <TableCell align="center">
                          <IconButton size="small" color="error" onClick={() => supprimerProduit(produit.id)}><Delete /></IconButton>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            )}
          </CardContent>
        </Card>

        {/* Add Product Dialog */}
        <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: 4 } }}>
          <DialogTitle>
            <Box display="flex" justifyContent="space-between" alignItems="center">
              <Typography variant="h5" fontWeight={700}>➕ Ajouter un produit</Typography>
              <IconButton onClick={() => setDialogOpen(false)}><Close /></IconButton>
            </Box>
          </DialogTitle>
          <form onSubmit={handleSubmit}>
            <DialogContent dividers>
              <Stack spacing={3}>
                <TextField fullWidth label="Nom du produit" name="nom" value={formData.nom} onChange={handleChange} required />
                <TextField fullWidth label="Description" name="description" value={formData.description} onChange={handleChange} multiline rows={3} required />
                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <TextField fullWidth label="Prix" name="prix" type="number" value={formData.prix} onChange={handleChange} InputProps={{ endAdornment: <InputAdornment position="end">€</InputAdornment> }} required inputProps={{ step: '0.01' }} />
                  </Grid>
                  <Grid item xs={6}>
                    <TextField fullWidth label="Stock" name="stock" type="number" value={formData.stock} onChange={handleChange} required />
                  </Grid>
                </Grid>
                <TextField fullWidth label="Marque" name="marque" value={formData.marque} onChange={handleChange} required />
                <FormControl fullWidth required>
                  <InputLabel>Catégorie</InputLabel>
                  <Select name="categorie" value={formData.categorie} onChange={handleChange} label="Catégorie">
                    {categories.map((cat) => <MenuItem key={cat.id} value={cat.id}>{cat.nom}</MenuItem>)}
                  </Select>
                </FormControl>
                <Box>
                  <Button variant="outlined" component="label" startIcon={<Image />} fullWidth>
                    Choisir une image
                    <input type="file" name="image" hidden accept="image/*" onChange={handleChange} />
                  </Button>
                  {formData.image && <Typography variant="caption" color="success.main" display="block" mt={1}>✓ {formData.image.name}</Typography>}
                </Box>
              </Stack>
            </DialogContent>
            <DialogActions sx={{ p: 3 }}>
              <Button onClick={() => setDialogOpen(false)} variant="outlined" sx={{ borderRadius: 3 }}>Annuler</Button>
              <Button type="submit" variant="contained" startIcon={<CheckCircle />} sx={{ borderRadius: 3, px: 4, background: 'linear-gradient(135deg, #8b5e34, #cfa570)' }}>Ajouter</Button>
            </DialogActions>
          </form>
        </Dialog>
      </Container>
    </Box>
  );
}

export default VendorDashboard;
