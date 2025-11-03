import { Link } from 'react-router-dom';
import { Box, Typography, Fade, Grow } from '@mui/material';
import { useState, useEffect } from 'react';

function Home() {
  const [showTitle, setShowTitle] = useState(false);
  const [showText, setShowText] = useState(false);
  const [showButtons, setShowButtons] = useState(false);

  useEffect(() => {
    setTimeout(() => setShowTitle(true), 300);  
    setTimeout(() => setShowText(true), 800);   
    setTimeout(() => setShowButtons(true), 1300); 
  }, []);

  return (
    <Box sx={{ textAlign: 'center', padding: '3rem' }}>
     
      <Fade in={showTitle} timeout={1000}>
        <Typography variant="h3" component="h1" gutterBottom>
          Bienvenue sur NCDK
        </Typography>
      </Fade>

     
      <Fade in={showText} timeout={1000}>
        <Typography variant="h6" component="p" gutterBottom>
          Votre plateforme de vente en ligne <br />
          pour une meilleure expérience, inscrivez-vous
        </Typography>
      </Fade>

      
      <Grow in={showButtons} timeout={1000}>
        <Box sx={{ marginTop: '2rem', display: 'flex', gap: 2, justifyContent: 'center' }}>
          <Link to="/products" style={styles.button}>
            Voir les produits
          </Link>
          <Link to="/register" style={{ ...styles.button, backgroundColor: '#28a745' }}>
            Créer un compte
          </Link>
        </Box>
      </Grow>
    </Box>
  );
}

const styles = {
  button: {
    padding: '1rem 2rem',
    backgroundColor: '#007bff',
    color: 'white',
    textDecoration: 'none',
    borderRadius: '5px',
    transition: 'transform 0.3s',
    display: 'inline-block',
    '&:hover': {
      transform: 'scale(1.05)',
    },
  },
};

export default Home;
