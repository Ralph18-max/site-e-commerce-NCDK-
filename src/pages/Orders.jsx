import { useState, useEffect } from 'react';
import {
  Container,
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Chip,
  CircularProgress,
  Alert,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Stepper,
  Step,
  StepLabel,
  Divider,
  Avatar,
  Stack,
  Fade,
} from '@mui/material';
import {
  Receipt,
  CheckCircle,
  LocalShipping,
  Inventory,
  HourglassEmpty,
  LocationOn,
} from '@mui/icons-material';
import api from '../services/api';

function Orders() {
  const [commandes, setCommandes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchCommandes();
  }, []);

  const fetchCommandes = async () => {
    try {
      const response = await api.get('/commandes/');
      setCommandes(response.data);
      setLoading(false);
    } catch (err) {
      setError('Erreur lors du chargement des commandes');
      setLoading(false);
    }
  };

  const getStatusConfig = (status) => {
    const configs = {
      en_attente: {
        label: 'En attente',
        color: 'warning',
        icon: <HourglassEmpty sx={{ color: '#8b5e34' }} />,
        step: 0,
      },
      confirmee: {
        label: 'Confirmée',
        color: 'info',
        icon: <CheckCircle sx={{ color: '#a57447' }} />,
        step: 1,
      },
      expediee: {
        label: 'Expédiée',
        color: 'primary',
        icon: <LocalShipping sx={{ color: '#b3885d' }} />,
        step: 2,
      },
      livree: {
        label: 'Livrée',
        color: 'success',
        icon: <Inventory sx={{ color: '#cfa570' }} />,
        step: 3,
      },
    };
    return configs[status] || configs.en_attente;
  };

  const steps = ['En attente', 'Confirmée', 'Expédiée', 'Livrée'];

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
    <Box
      sx={{
        background: 'linear-gradient(180deg, #0a0a0f 0%, #13131a 100%)',
        minHeight: 'calc(100vh - 200px)',
        py: 8,
      }}
    >
      <Container maxWidth="xl">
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
            📦 Mes Commandes
          </Typography>
          <Typography variant="h6" color="text.secondary">
            {commandes.length} commande{commandes.length > 1 ? 's' : ''}
          </Typography>
        </Box>

        {commandes.length === 0 ? (
          <Card sx={{ textAlign: 'center', py: 10 }}>
            <CardContent>
              <Receipt sx={{ fontSize: 100, color: 'text.secondary', mb: 3 }} />
              <Typography variant="h5" fontWeight={700} gutterBottom>
                Aucune commande
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Vous n'avez pas encore passé de commande
              </Typography>
            </CardContent>
          </Card>
        ) : (
          <Stack spacing={4}>
            {commandes.map((commande, index) => {
              const statusConfig = getStatusConfig(commande.status);
              return (
                <Fade in key={commande.id} timeout={300 + index * 100}>
                  <Card
                    sx={{
                      transition: 'all 0.3s',
                      '&:hover': {
                        transform: 'translateY(-4px)',
                        boxShadow: '0 20px 40px rgba(171, 120, 70, 0.2)',
                      },
                    }}
                  >
                    <CardContent sx={{ p: 4 }}>
                      {/* Header */}
                      <Grid container spacing={3} mb={4}>
                        <Grid item xs={12} sm={6} md={3}>
                          <Typography variant="caption" color="text.secondary">
                            Commande
                          </Typography>
                          <Typography variant="h6" fontWeight={700}>
                            #{commande.id}
                          </Typography>
                        </Grid>
                        <Grid item xs={12} sm={6} md={3}>
                          <Typography variant="caption" color="text.secondary">
                            Date
                          </Typography>
                          <Typography variant="h6" fontWeight={700}>
                            {new Date(commande.date_commande).toLocaleDateString('fr-FR')}
                          </Typography>
                        </Grid>
                        <Grid item xs={12} sm={6} md={3}>
                          <Typography variant="caption" color="text.secondary">
                            Total
                          </Typography>
                          <Typography
                            variant="h5"
                            fontWeight={900}
                            sx={{
                              background: 'linear-gradient(135deg, #8b5e34, #cfa570)',
                              WebkitBackgroundClip: 'text',
                              WebkitTextFillColor: 'transparent',
                            }}
                          >
                            {commande.total}€
                          </Typography>
                        </Grid>
                        <Grid item xs={12} sm={6} md={3}>
                          <Typography variant="caption" color="text.secondary" display="block" mb={1}>
                            Statut
                          </Typography>
                          <Chip
                            icon={statusConfig.icon}
                            label={statusConfig.label}
                            sx={{
                              fontWeight: 600,
                              fontSize: '0.9rem',
                              backgroundColor: (() => {
                                switch (commande.status) {
                                  case 'en_attente':
                                    return 'rgba(171, 120, 70, 0.2)';
                                  case 'confirmee':
                                    return 'rgba(171, 120, 70, 0.4)';
                                  case 'expediee':
                                    return 'rgba(171, 120, 70, 0.6)';
                                  case 'livree':
                                    return 'rgba(171, 120, 70, 0.8)';
                                  default:
                                    return 'rgba(171, 120, 70, 0.2)';
                                }
                              })(),
                              color: '#8b5e34',
                            }}
                          />
                        </Grid>
                      </Grid>

                      {/* Stepper */}
                      <Box mb={4}>
                        <Stepper activeStep={statusConfig.step} alternativeLabel>
                          {steps.map((label) => (
                            <Step key={label}>
                              <StepLabel
                                sx={{
                                  '& .MuiStepLabel-label.Mui-active': {
                                    color: '#8b5e34',
                                  },
                                  '& .MuiStepLabel-label.Mui-completed': {
                                    color: '#cfa570',
                                  },
                                }}
                              >
                                {label}
                              </StepLabel>
                            </Step>
                          ))}
                        </Stepper>
                      </Box>

                      <Divider sx={{ my: 3 }} />

                      {/* Address */}
                      <Box mb={3}>
                        <Box display="flex" alignItems="center" gap={1} mb={1}>
                          <LocationOn sx={{ color: '#8b5e34' }} />
                          <Typography variant="subtitle2" fontWeight={600}>
                            Adresse de livraison
                          </Typography>
                        </Box>
                        <Typography variant="body2" color="text.secondary" pl={4}>
                          {commande.adresse_livraison}
                        </Typography>
                      </Box>

                      {/* Products Table */}
                      {commande.produits && commande.produits.length > 0 && (
                        <Box>
                          <Typography variant="subtitle2" fontWeight={600} mb={2}>
                            📦 Produits commandés
                          </Typography>
                          <TableContainer
                            component={Paper}
                            sx={{
                              background: 'rgba(255, 255, 255, 0.02)',
                              boxShadow: 'none',
                            }}
                          >
                            <Table>
                              <TableHead>
                                <TableRow>
                                  <TableCell sx={{ fontWeight: 700 }}>Produit</TableCell>
                                  <TableCell align="center" sx={{ fontWeight: 700 }}>
                                    Quantité
                                  </TableCell>
                                  <TableCell align="right" sx={{ fontWeight: 700 }}>
                                    Prix unitaire
                                  </TableCell>
                                  <TableCell align="right" sx={{ fontWeight: 700 }}>
                                    Total
                                  </TableCell>
                                </TableRow>
                              </TableHead>
                              <TableBody>
                                {commande.produits.map((item, idx) => (
                                  <TableRow key={idx}>
                                    <TableCell>{item.produit_nom}</TableCell>
                                    <TableCell align="center">
                                      <Chip
                                        label={item.quantite}
                                        size="small"
                                        sx={{
                                          backgroundColor: 'rgba(171, 120, 70, 0.2)',
                                          color: '#8b5e34',
                                        }}
                                      />
                                    </TableCell>
                                    <TableCell align="right">{item.prix_unitaire}€</TableCell>
                                    <TableCell align="right" sx={{ fontWeight: 700 }}>
                                      {(item.quantite * item.prix_unitaire).toFixed(2)}€
                                    </TableCell>
                                  </TableRow>
                                ))}
                              </TableBody>
                            </Table>
                          </TableContainer>
                        </Box>
                      )}
                    </CardContent>
                  </Card>
                </Fade>
              );
            })}
          </Stack>
        )}
      </Container>
    </Box>
  );
}

export default Orders;
