import { Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  Avatar,
  Stack,
  Fade,
  Grow,
  Zoom,
  CircularProgress,
} from '@mui/material';
import {
  FlashOn,
  Security,
  CardGiftcard,
  TrendingUp,
  People,
  Store,
  ArrowForward,
} from '@mui/icons-material';
import { useEffect, useState } from 'react';

function Home() {
  const [visible, setVisible] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
      setVisible(true);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  const features = [
    {
      icon: <FlashOn sx={{ fontSize: 60 }} />,
      title: 'Ultra Rapide',
      description: 'Livraison express en 24h partout en Côte d\'Ivoire',
      color: '#c49a6c',
    },
    {
      icon: <Security sx={{ fontSize: 60 }} />,
      title: 'Sécurisé',
      description: 'Paiements 100% protégés avec cryptage SSL',
      color: '#8b5e3c',
    },
    {
      icon: <CardGiftcard sx={{ fontSize: 60 }} />,
      title: 'Exclusif',
      description: 'Produits uniques et élégants choisis avec soin',
      color: '#d6b692',
    },
  ];

  const stats = [
    { number: '10K+', label: 'Produits', icon: <Store /> },
    { number: '5K+', label: 'Clients satisfaits', icon: <People /> },
    { number: '500+', label: 'Vendeurs actifs', icon: <TrendingUp /> },
  ];

  if (loading) {
    return (
      <Box
        sx={{
          height: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(180deg, #2c1a0e, #000)',
        }}
      >
        <Zoom in timeout={800}>
          <Box textAlign="center">
            <CircularProgress
              size={80}
              thickness={4}
              sx={{
                color: '#c49a6c',
                animation: 'glow 2s ease-in-out infinite',
                '@keyframes glow': {
                  '0%, 100%': { filter: 'drop-shadow(0 0 5px #c49a6c)' },
                  '50%': { filter: 'drop-shadow(0 0 20px #c49a6c)' },
                },
              }}
            />
            <Typography
              variant="h5"
              sx={{
                mt: 3,
                background: 'linear-gradient(90deg, #fff, #c49a6c)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontWeight: 600,
                letterSpacing: 1,
              }}
            >
              Préparation de votre expérience...
            </Typography>
          </Box>
        </Zoom>
      </Box>
    );
  }

  return (
    <Box sx={{ background: 'linear-gradient(180deg, #f9f7f4 0%, #f3ece6 100%)' }}>
      {/* HERO */}
      <Box
        sx={{
          position: 'relative',
          overflow: 'hidden',
          pt: { xs: 10, md: 15 },
          pb: { xs: 10, md: 15 },
          background: 'linear-gradient(135deg, #fff6eb 0%, #c49a6c33 100%)',
        }}
      >
        {[...Array(20)].map((_, i) => (
          <Box
            key={i}
            sx={{
              position: 'absolute',
              width: 6,
              height: 6,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #fff, #c49a6c)',
              opacity: 0.3,
              animation: `float ${5 + i * 0.5}s infinite ease-in-out`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              '@keyframes float': {
                '0%, 100%': { transform: 'translateY(0px)' },
                '50%': { transform: 'translateY(-20px)' },
              },
            }}
          />
        ))}

        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
          <Fade in={visible} timeout={1000}>
            <Box textAlign="center">
              <Zoom in={visible} timeout={800}>
                <Box
                  sx={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 1,
                    px: 3,
                    py: 1,
                    mb: 4,
                    background: 'rgba(255,255,255,0.6)',
                    borderRadius: 50,
                    border: '1px solid rgba(196,154,108,0.3)',
                    backdropFilter: 'blur(10px)',
                  }}
                >
                  <Box
                    sx={{
                      width: 10,
                      height: 10,
                      borderRadius: '50%',
                      background: 'linear-gradient(90deg, #fff, #c49a6c)',
                      animation: 'pulse 2s infinite',
                      '@keyframes pulse': {
                        '0%, 100%': { opacity: 1 },
                        '50%': { opacity: 0.4 },
                      },
                    }}
                  />
                  <Typography variant="body2" fontWeight={600} color="#4b3621">
                    🤎 Une expérience shopping raffinée
                  </Typography>
                </Box>
              </Zoom>

              <Typography
                variant="h1"
                sx={{
                  fontSize: { xs: '3.5rem', sm: '5rem', md: '7rem' },
                  fontWeight: 900,
                  mb: 3,
                  background: 'linear-gradient(90deg, #ffffff 0%, #c49a6c 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  letterSpacing: '-0.03em',
                  lineHeight: 1.1,
                  textShadow: '0 0 20px rgba(196,154,108,0.3)',
                }}
              >
                NCDK
              </Typography>

              <Typography
                variant="h5"
                sx={{
                  maxWidth: 800,
                  mx: 'auto',
                  mb: 6,
                  fontSize: { xs: '1.1rem', md: '1.5rem' },
                  lineHeight: 1.6,
                  color: '#4b3621',
                }}
              >
                La marketplace{' '}
                <Box component="span" sx={{ color: '#c49a6c', fontWeight: 700 }}>
                  élégante et responsable
                </Box>{' '}
                où chaque achat devient{' '}
                <Box component="span" sx={{ color: '#8b5e3c', fontWeight: 700 }}>
                  une expérience raffinée
                </Box>{' '}
                ✨
              </Typography>

              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                spacing={2}
                justifyContent="center"
                sx={{ mb: 8 }}
              >
                <Button
                  component={RouterLink}
                  to="/products"
                  variant="contained"
                  size="large"
                  endIcon={<ArrowForward />}
                  sx={{
                    px: 5,
                    py: 2,
                    fontSize: '1.1rem',
                    borderRadius: 3,
                    background: 'linear-gradient(90deg, #c49a6c, #8b5e3c)',
                    color: '#fff',
                    boxShadow: '0 10px 30px rgba(139,94,60,0.4)',
                    '&:hover': {
                      background: 'linear-gradient(90deg, #d6b692, #a17248)',
                    },
                  }}
                >
                  Explorer les produits
                </Button>
                <Button
                  component={RouterLink}
                  to="/register"
                  variant="outlined"
                  size="large"
                  sx={{
                    px: 5,
                    py: 2,
                    fontSize: '1.1rem',
                    borderRadius: 3,
                    borderWidth: 2,
                    color: '#4b3621',
                    borderColor: 'rgba(139,94,60,0.4)',
                    '&:hover': {
                      borderColor: '#c49a6c',
                      background: 'rgba(196,154,108,0.1)',
                    },
                  }}
                >
                  Devenir vendeur
                </Button>
              </Stack>
            </Box>
          </Fade>
        </Container>
      </Box>

     {/* FEATURES */}
<Container maxWidth="lg" sx={{ py: { xs: 8, md: 12 } }}>
  <Grid container spacing={4}>
    {features.map((feature, index) => (
      <Grid item xs={12} md={4} key={index}>
        <Grow in={visible} timeout={1000 + index * 200}>
          <Card
            sx={{
              height: '100%',
              textAlign: 'center',
              transition: 'all 0.4s ease',
              background: 'linear-gradient(145deg, #ffffffee, #f9f4efee)',
              backdropFilter: 'blur(6px)',
              border: '1px solid rgba(196,154,108,0.2)',
              boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
              '&:hover': {
                transform: 'translateY(-10px)',
                boxShadow: '0 10px 25px rgba(196,154,108,0.25)',
              },
            }}
          >
            <CardContent sx={{ p: 5 }}>
              <Avatar
                sx={{
                  width: 90,
                  height: 90,
                  mx: 'auto',
                  mb: 3,
                  background: `linear-gradient(135deg, #fff, ${feature.color})`,
                  color: '#4b3621',
                  boxShadow: `0 4px 10px ${feature.color}33`,
                }}
              >
                {feature.icon}
              </Avatar>
              <Typography
                variant="h5"
                fontWeight={700}
                gutterBottom
                sx={{
                  color: '#4b3621',
                  letterSpacing: '0.5px',
                }}
              >
                {feature.title}
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  color: '#5c4a3f',
                  lineHeight: 1.6,
                }}
              >
                {feature.description}
              </Typography>
            </CardContent>
          </Card>
        </Grow>
      </Grid>
    ))}
  </Grid>
</Container>

    </Box>
  );
}

export default Home;
