// src/components/Footer.jsx
import React from 'react';
import { Container, Grid, Typography, Link, Box } from '@mui/material';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <Box component="footer" sx={{ bgcolor: '#1a1a1a', color: '#fff', pt: 6, mt: 'auto' }}>
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {/* Section 1 : À propos */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" gutterBottom>
              NCDK E-commerce
            </Typography>
            <Typography variant="body2" color="grey.500">
              Votre marketplace de confiance pour acheter et vendre des produits de qualité.
            </Typography>
          </Grid>

          {/* Section 2 : Liens rapides */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="subtitle1" gutterBottom>
              Liens rapides
            </Typography>
            <Link href="/" color="inherit" underline="hover" display="block" mb={0.5}>
              Accueil
            </Link>
            <Link href="/products" color="inherit" underline="hover" display="block" mb={0.5}>
              Produits
            </Link>
            <Link href="/register" color="inherit" underline="hover" display="block">
              Devenir vendeur
            </Link>
          </Grid>

          {/* Section 3 : Support */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="subtitle1" gutterBottom>
              Support
            </Typography>
            <Link href="#" color="inherit" underline="hover" display="block" mb={0.5}>
              FAQ
            </Link>
            <Link href="#" color="inherit" underline="hover" display="block" mb={0.5}>
              Contact
            </Link>
            <Link href="#" color="inherit" underline="hover" display="block">
              Conditions d'utilisation
            </Link>
          </Grid>

          {/* Section 4 : Réseaux sociaux */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="subtitle1" gutterBottom>
              Suivez-nous
            </Typography>
            <Link href="#" color="inherit" underline="hover" display="block" mb={0.5}>
               Facebook
            </Link>
            <Link href="#" color="inherit" underline="hover" display="block" mb={0.5}>
               Instagram
            </Link>
            <Link href="#" color="inherit" underline="hover" display="block" mb={0.5}>
               Twitter
            </Link>
            <Link href="#" color="inherit" underline="hover" display="block">
              LinkedIn
            </Link>
          </Grid>
        </Grid>
      </Container>

      {/* Barre de copyright */}
      <Box sx={{ bgcolor: '#111', textAlign: 'center', py: 3, mt: 4, borderTop: '1px solid #333' }}>
        <Typography variant="body2">
          © {currentYear} NCDK E-commerce. Tous droits réservés.
        </Typography>
      </Box>
    </Box>
  );
}

export default Footer;
