import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Typography, TextField, Button, Fade, Grow, Snackbar, Alert, Slide } from '@mui/material';
import api from '../services/api';


function SlideTransition(props) {
  return <Slide {...props} direction="up" />;
}

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showTitle, setShowTitle] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'error' });

  const navigate = useNavigate();

  useEffect(() => {
    setTimeout(() => setShowTitle(true), 300);
    setTimeout(() => setShowForm(true), 800);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await api.post('/token/', { username, password });
      localStorage.setItem('token', response.data.access);
      localStorage.setItem('refresh', response.data.refresh);
      localStorage.setItem('user_type', response.data.user_type);
      localStorage.setItem('username', response.data.username);
      
      setSnackbar({ open: true, message: 'Connexion réussie !', severity: 'success' });
      setTimeout(() => navigate('/products'), 1200); 
    } catch (err) {
      setSnackbar({ open: true, message: 'Identifiants incorrects', severity: 'error' });
    }
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: 'calc(100vh - 80px)',
        p: 2,
      }}
    >
      <Box sx={{ width: '100%', maxWidth: 400 }}>
        
        <Fade in={showTitle} timeout={1000}>
          <Typography variant="h4" component="h2" sx={{ mb: 3, textAlign: 'center' }}>
            Connexion
          </Typography>
        </Fade>

        <Grow in={showForm} timeout={1000}>
          <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{
              display: 'flex',
              flexDirection: 'column',
              gap: 2,
              backgroundColor: 'background.paper',
              p: 4,
              borderRadius: 2,
              boxShadow: 3,
            }}
          >
            <TextField
              label="Nom d'utilisateur"
              variant="outlined"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              fullWidth
              sx={{
                '& .MuiInputBase-input': { fontSize: '1.5rem' },
                '& .MuiInputLabel-root': { fontSize: '1.2rem' },
              }}
            />

            <TextField
              label="Mot de passe"
              type="password"
              variant="outlined"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              fullWidth
              sx={{
                '& .MuiInputBase-input': { fontSize: '1.5rem' },
                '& .MuiInputLabel-root': { fontSize: '1.2rem' },
              }}
            />

            <Button
              type="submit"
              variant="contained"
              color="primary"
              size="large"
              sx={{
                mt: 1,
                fontWeight: 'bold',
                transition: 'transform 0.3s',
                '&:hover': { transform: 'scale(1.05)' },
              
              }}
            >
              Se connecter
            </Button>
          </Box>
        </Grow>
      </Box>

      {/* Snackbar pour notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        TransitionComponent={SlideTransition}
      >
        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default Login;
