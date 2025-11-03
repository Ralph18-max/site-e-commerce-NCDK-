import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Alert
} from '@mui/material';
import api from '../services/api';

function Register() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    user_type: 'visiteur'
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/register/', formData);
      alert('Inscription réussie ! Vous pouvez vous connecter.');
      navigate('/login');
    } catch (err) {
      console.error('ERREUR COMPLÈTE:', err.response);
      if (err.response?.data?.username) {
        setError('Ce nom d\'utilisateur existe déjà !');
      } else if (err.response?.data?.email) {
        setError('Cet email existe déjà !');
      } else {
        setError('Erreur lors de l\'inscription');
      }
    }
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
      <Box
        sx={{
          bgcolor: 'background.paper',
          p: 4,
          borderRadius: 2,
          boxShadow: 3,
          width: '100%',
          maxWidth: 400,
        }}
      >
        <Typography variant="h4" align="center" gutterBottom>
          Inscription
        </Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <TextField
            label="Nom d'utilisateur"
            name="username"
            value={formData.username}
            onChange={handleChange}
            required
            fullWidth
            sx={{
                '& .MuiInputBase-input': { fontSize: '1.2rem' },
                '& .MuiInputLabel-root': { fontSize: '1rem' },
              }}
          />
          <TextField
            label="Email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            fullWidth
            sx={{
                '& .MuiInputBase-input': { fontSize: '1.2rem' },
                '& .MuiInputLabel-root': { fontSize: '1rem' },
              }}
          />
          <TextField
            label="Mot de passe"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            fullWidth
            sx={{
                '& .MuiInputBase-input': { fontSize: '1.2rem' },
                '& .MuiInputLabel-root': { fontSize: '1rem' },
              }}
          />
          <FormControl fullWidth>
            <InputLabel id="user-type-label">Type d'utilisateur</InputLabel>
            <Select
              labelId="user-type-label"
              name="user_type"
              value={formData.user_type}
              label="Type d'utilisateur"
              onChange={handleChange}
            >
              <MenuItem value="visiteur">Visiteur</MenuItem>
              <MenuItem value="vendeur">Vendeur</MenuItem>
            </Select>
          </FormControl>

          <Button type="submit" variant="contained" color="success" size="large">
            S'inscrire
          </Button>
        </Box>
      </Box>
    </Box>
  );
}

export default Register;
