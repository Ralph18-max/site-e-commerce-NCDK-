import { useState, useEffect } from "react";
import api from "../services/api";
import {
  Box,
  Container,
  Typography,
  CircularProgress,
  Alert,
  AlertTitle,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Card,
  CardHeader,
  CardContent,
  Divider,
  Grid,
  Chip,
} from "@mui/material";

function Orders() {
  const [commandes, setCommandes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchCommandes();
  }, []);

  const fetchCommandes = async () => {
    try {
      const response = await api.get("/commandes/");
      setCommandes(response.data);
      setLoading(false);
    } catch (err) {
      setError("Erreur lors du chargement des commandes");
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "en_attente":
        return "warning";
      case "confirmee":
        return "info";
      case "expediee":
        return "secondary";
      case "livree":
        return "success";
      default:
        return "default";
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case "en_attente":
        return "En attente";
      case "confirmee":
        return "Confirmée";
      case "expediee":
        return "Expédiée";
      case "livree":
        return "Livrée";
      default:
        return status;
    }
  };

  if (loading) {
    return (
      <Container sx={{ py: 10, textAlign: "center" }}>
        <CircularProgress size={60} />
        <Typography mt={2}>Chargement de vos commandes...</Typography>
      </Container>
    );
  }

  if (error) {
    return (
      <Container sx={{ py: 10 }}>
        <Alert severity="error">
          <AlertTitle>Erreur</AlertTitle>
          {error}
        </Alert>
      </Container>
    );
  }

  return (
    <Box sx={{ minHeight: "calc(100vh - 200px)", py: 5, bgcolor: "grey.100" }}>
      <Container>
        <Typography
          variant="h3"
          sx={{
            mb: 4,
            background: "linear-gradient(to right, #9c27b0, #f50057)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Mes Commandes
        </Typography>

        {commandes.length === 0 ? (
          <Card sx={{ textAlign: "center", py: 10 }}>
            <Typography variant="h1" mb={2}>
              🛒
            </Typography>
            <Typography variant="h5" mb={1}>
              Aucune commande
            </Typography>
            <Typography color="text.secondary">
              Vous n'avez pas encore passé de commande
            </Typography>
          </Card>
        ) : (
          <Grid container spacing={3}>
            {commandes.map((commande) => (
              <Grid item xs={12} key={commande.id}>
                <Card>
                  <CardHeader
                    title={`Commande #${commande.id}`}
                    subheader={new Date(
                      commande.date_commande
                    ).toLocaleDateString("fr-FR")}
                  />
                  <Divider />
                  <CardContent>
                    <Grid container spacing={2}>
                      <Grid item xs={6} md={3}>
                        <Typography color="text.secondary">Total</Typography>
                        <Typography variant="h6">
                          {commande.total}FrancCFA
                        </Typography>
                      </Grid>
                      <Grid item xs={6} md={3}>
                        <Typography color="text.secondary">Statut</Typography>
                        <Chip
                          label={getStatusLabel(commande.status)}
                          color={getStatusColor(commande.status)}
                          variant="outlined"
                        />
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <Typography color="text.secondary">
                          Adresse de livraison
                        </Typography>
                        <Typography>{commande.adresse_livraison}</Typography>
                      </Grid>
                    </Grid>

                    {commande.produits && commande.produits.length > 0 && (
                      <Table sx={{ mt: 3 }} size="small">
                        <TableHead>
                          <TableRow>
                            <TableCell>Produit</TableCell>
                            <TableCell align="right">Quantité</TableCell>
                            <TableCell align="right">Prix unitaire</TableCell>
                            <TableCell align="right">Total</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {commande.produits.map((item, index) => (
                            <TableRow key={index}>
                              <TableCell>{item.produit_nom}</TableCell>
                              <TableCell align="right">{item.quantite}</TableCell>
                              <TableCell align="right">
                                {item.prix_unitaire}FrancCFA
                              </TableCell>
                              <TableCell align="right" sx={{ fontWeight: "bold" }}>
                                {(item.quantite * item.prix_unitaire).toFixed(2)}FrancCFA
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    )}
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}
      </Container>
    </Box>
  );
}

export default Orders;
