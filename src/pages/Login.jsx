import { useState } from 'react';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import {
  Container,
  Box,
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  Alert,
  InputAdornment,
  IconButton,
  Link,
  Divider,
  CircularProgress,
} from '@mui/material';
import { Visibility, VisibilityOff, Login as LoginIcon, ArrowForward } from '@mui/icons-material';
import api from '../services/api';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await api.post('/token/', { username, password });
      localStorage.setItem('token', response.data.access);
      localStorage.setItem('refresh', response.data.refresh);
      localStorage.setItem('user_type', response.data.user_type);
      localStorage.setItem('username', response.data.username);
      navigate('/products');
    } catch (err) {
      setError(err.response?.data?.detail || 'Identifiants incorrects');
    } finally {
      setLoading(false);
    }
  };

  // 🎨 Couleur marron doré personnalisée
  const brownFocus = {
    '& label.Mui-focused': { color: '#A0522D' },
    '& .MuiOutlinedInput-root': {
      '& fieldset': { borderColor: 'rgba(160, 82, 45, 0.4)' },
      '&:hover fieldset': { borderColor: '#C68642' },
      '&.Mui-focused fieldset': { borderColor: '#A0522D' },
    },
  };

  return (
    <Box
      sx={{
        minHeight: 'calc(100vh - 200px)',
        display: 'flex',
        alignItems: 'center',
        background: 'linear-gradient(135deg, #f3e6da 0%, #d9c3a2 100%)',
        py: 8,
    }}>
      <Container maxWidth="sm">
        <Card
          sx={{
            transition: 'box-shadow 0.4s ease, background 0.4s ease',
            background: 'linear-gradient(145deg, #fff9f0ee, #f4ede0ee)',
            border: '1px solid rgba(160, 82, 45, 0.1)',
            boxShadow: '0 8px 25px rgba(160, 82, 45, 0.12)',
            backdropFilter: 'blur(8px)',
            '&:hover': {
              boxShadow: '0 10px 28px rgba(160, 82, 45, 0.18)',
              background: 'linear-gradient(145deg, #fffaf3, #f6efe4)',
            },
          }}
        >
          <CardContent sx={{ p: { xs: 3, sm: 5 } }}>
            {/* Header */}
            <Box textAlign="center" mb={4}>
              <Box
                sx={{
                  width: 80,
                  height: 80,
                  mx: 'auto',
                  mb: 3,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #A0522D, #C68642)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 6px 20px rgba(160, 82, 45, 0.25)',
                }}
              >
                <LoginIcon sx={{ fontSize: 40, color: 'white' }} />
              </Box>
              <Typography
                variant="h4"
                fontWeight={800}
                gutterBottom
                sx={{
                  background: 'linear-gradient(135deg, #A0522D, #C68642)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Connexion
              </Typography>
              <Typography variant="body1" sx={{ color: '#5c4432' }}>
                Bienvenue ! Connectez-vous à votre compte
              </Typography>
            </Box>

            {error && (
              <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
                {error}
              </Alert>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit}>
              <TextField
                fullWidth
                label="Nom d'utilisateur"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                sx={{ mb: 3, ...brownFocus }}
                autoFocus
              />

              <TextField
                fullWidth
                label="Mot de passe"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                sx={{ mb: 4, ...brownFocus }}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />

              <Button
                type="submit"
                fullWidth
                variant="contained"
                size="large"
                disabled={loading}
                endIcon={loading ? <CircularProgress size={20} color="inherit" /> : <ArrowForward />}
                sx={{
                  py: 1.5,
                  fontSize: '1.1rem',
                  borderRadius: 3,
                  fontWeight: 600,
                  background: 'linear-gradient(135deg, #C68642, #A0522D)',
                  color: 'white',
                  boxShadow: '0 6px 18px rgba(160, 82, 45, 0.25)',
                  transition: 'all 0.4s ease',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #D4B894, #9C6A3E)',
                    boxShadow: '0 8px 22px rgba(160, 82, 45, 0.3)',
                  },
                }}
              >
                {loading ? 'Connexion...' : 'Se connecter'}
              </Button>
            </form>

            <Divider sx={{ my: 3 }} />

            <Box textAlign="center">
              <Typography variant="body2" sx={{ color: '#5c4432' }}>
                Pas encore de compte ?{' '}
                <Link
                  component={RouterLink}
                  to="/register"
                  sx={{
                    color: '#A0522D',
                    fontWeight: 600,
                    textDecoration: 'none',
                    '&:hover': { color: '#C68642' },
                  }}
                >
                  Créer un compte
                </Link>
              </Typography>
            </Box>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
}

export default Login;
