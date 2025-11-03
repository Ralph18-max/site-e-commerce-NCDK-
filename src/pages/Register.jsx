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
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  CircularProgress,
} from '@mui/material';
import { Visibility, VisibilityOff, PersonAdd, ArrowForward } from '@mui/icons-material';
import api from '../services/api';

function Register() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    user_type: 'visiteur',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await api.post('/register/', formData);
      navigate('/login');
    } catch (err) {
      if (err.response?.data?.username) {
        setError("Ce nom d'utilisateur existe déjà");
      } else if (err.response?.data?.email) {
        setError("Cet email existe déjà");
      } else {
        setError("Erreur lors de l'inscription");
      }
    } finally {
      setLoading(false);
    }
  };

  // Couleur marron/doré pour focus et survol
  const brownFocus = {
    '& label.Mui-focused': { color: '#8b5e34' },
    '& .MuiOutlinedInput-root': {
      '& fieldset': { borderColor: 'rgba(139,94,52,0.4)' },
      '&:hover fieldset': { borderColor: '#a57447' },
      '&.Mui-focused fieldset': { borderColor: '#8b5e34' },
    },
  };

  return (
    <Box
      sx={{
        minHeight: 'calc(100vh - 200px)',
        display: 'flex',
        alignItems: 'center',
        background: 'linear-gradient(135deg, #ffffff 0%, #d8bfa3 100%)',
        py: 8,
      }}
    >
      <Container maxWidth="sm">
        <Card
          sx={{
            transition: 'box-shadow 0.4s ease, background 0.4s ease',
            background: 'linear-gradient(145deg, #ffffffee, #f9f4efee)',
            border: '1px solid rgba(139, 92, 46, 0.1)',
            boxShadow: '0 8px 25px rgba(139, 92, 46, 0.12)',
            backdropFilter: 'blur(8px)',
            '&:hover': {
              boxShadow: '0 10px 28px rgba(139, 92, 46, 0.18)',
              background: 'linear-gradient(145deg, #fffdfb, #f6ede4)',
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
                  background: 'linear-gradient(135deg, #8b5e34, #c8a97e)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 6px 20px rgba(139, 92, 46, 0.25)',
                }}
              >
                <PersonAdd sx={{ fontSize: 40, color: 'white' }} />
              </Box>
              <Typography
                variant="h4"
                fontWeight={800}
                gutterBottom
                sx={{
                  background: 'linear-gradient(135deg, #8b5e34, #c8a97e)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Inscription
              </Typography>
              <Typography variant="body1" sx={{ color: '#5c4a3f' }}>
                Créez votre compte NCDK gratuitement
              </Typography>
            </Box>

            {/* Error Alert */}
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
                name="username"
                value={formData.username}
                onChange={handleChange}
                required
                sx={{ mb: 3, ...brownFocus }}
                autoFocus
              />

              <TextField
                fullWidth
                label="Email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
                sx={{ mb: 3, ...brownFocus }}
              />

              <TextField
                fullWidth
                label="Mot de passe"
                name="password"
                type={showPassword ? 'text' : 'password'}
                value={formData.password}
                onChange={handleChange}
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

              <FormControl fullWidth sx={{ mb: 4 }}>
                <InputLabel>Type de compte</InputLabel>
                <Select
                  name="user_type"
                  value={formData.user_type}
                  onChange={handleChange}
                  label="Type de compte"
                  sx={{
                    '& .Mui-focused .MuiSelect-select': { color: '#8b5e34' },
                    '& .MuiInputLabel-root.Mui-focused': { color: '#8b5e34' },
                  }}
                >
                  <MenuItem value="visiteur">👤 Visiteur (Acheter)</MenuItem>
                  <MenuItem value="vendeur">🏪 Vendeur (Vendre)</MenuItem>
                </Select>
              </FormControl>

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
                  background: 'linear-gradient(135deg, #c8a97e, #8b5e34)',
                  color: 'white',
                  boxShadow: '0 6px 18px rgba(139, 92, 46, 0.25)',
                  transition: 'all 0.4s ease',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #d4b894, #9c6a3e)',
                    boxShadow: '0 8px 22px rgba(139, 92, 46, 0.3)',
                  },
                }}
              >
                {loading ? 'Création...' : 'Créer mon compte'}
              </Button>
            </form>

            <Divider sx={{ my: 3 }} />

            <Box textAlign="center">
              <Typography variant="body2" sx={{ color: '#5c4a3f' }}>
                Déjà un compte ?{' '}
                <Link
                  component={RouterLink}
                  to="/login"
                  sx={{
                    color: '#8b5e34',
                    fontWeight: 600,
                    textDecoration: 'none',
                    '&:hover': { textDecoration: 'underline' },
                  }}
                >
                  Se connecter
                </Link>
              </Typography>
            </Box>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
}

export default Register;
