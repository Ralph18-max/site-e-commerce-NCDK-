import { useState } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  ListItemIcon,
  Chip,
  useMediaQuery,
  useTheme,
  Container,
  Avatar,
  Menu,
  MenuItem,
  Divider,
} from '@mui/material';
import {
  Menu as MenuIcon,
  Home,
  Store,
  ShoppingCart,
  Dashboard,
  Login,
  PersonAdd,
  Logout,
  Person,
  Receipt,
} from '@mui/icons-material';

function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const navigate = useNavigate();

  const token = localStorage.getItem('token');
  const userType = localStorage.getItem('user_type');
  const username = localStorage.getItem('username');

  const handleLogout = () => {
    localStorage.clear();
    handleMenuClose();
    navigate('/');
  };

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const menuItems = [
    { text: 'Accueil', icon: <Home />, path: '/', show: true },
    { text: 'Produits', icon: <Store />, path: '/products', show: true },
    { text: 'Panier', icon: <ShoppingCart />, path: '/cart', show: token && userType === 'visiteur' },
    { text: 'Mes Commandes', icon: <Receipt />, path: '/orders', show: token && userType === 'visiteur' },
    { text: 'Dashboard', icon: <Dashboard />, path: '/vendor', show: token && userType === 'vendeur' },
  ];

  const drawer = (
    <Box sx={{ width: 280, pt: 2 }}>
      <Box sx={{ px: 3, mb: 2 }}>
        <Typography
          variant="h5"
          sx={{
            background: 'linear-gradient(135deg, #8B5E3C 0%, #C69C6D 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontWeight: 900,
          }}
        >
          ✨ NCDK
        </Typography>
      </Box>
      <Divider />
      <List>
        {menuItems.filter(item => item.show).map((item) => (
          <ListItem key={item.text} disablePadding>
            <ListItemButton
              component={RouterLink}
              to={item.path}
              onClick={() => setDrawerOpen(false)}
              sx={{
                borderRadius: 2,
                mx: 1,
                color: '#4b3621',
                '&:hover': {
                  background: 'linear-gradient(135deg, rgba(198,156,109,0.15), rgba(255,255,255,0.3))',
                },
              }}
            >
              <ListItemIcon sx={{ color: '#8B5E3C' }}>{item.icon}</ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Divider />
      {!token && (
        <List>
          <ListItem disablePadding>
            <ListItemButton
              component={RouterLink}
              to="/login"
              onClick={() => setDrawerOpen(false)}
              sx={{ borderRadius: 2, mx: 1 }}
            >
              <ListItemIcon sx={{ color: '#8B5E3C' }}>
                <Login />
              </ListItemIcon>
              <ListItemText primary="Connexion" />
            </ListItemButton>
          </ListItem>
          <ListItem disablePadding>
            <ListItemButton
              component={RouterLink}
              to="/register"
              onClick={() => setDrawerOpen(false)}
              sx={{ borderRadius: 2, mx: 1 }}
            >
              <ListItemIcon sx={{ color: '#C69C6D' }}>
                <PersonAdd />
              </ListItemIcon>
              <ListItemText primary="Inscription" />
            </ListItemButton>
          </ListItem>
        </List>
      )}
    </Box>
  );

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          background: 'linear-gradient(90deg, #fff 0%, #f6f0e8 100%)',
          color: '#4b3621',
          backdropFilter: 'blur(12px)',
          boxShadow: '0 4px 20px rgba(198,156,109,0.15)',
        }}
      >
        <Container maxWidth="xl">
          <Toolbar disableGutters>
            {/* Logo */}
            <Typography
              variant="h5"
              component={RouterLink}
              to="/"
              sx={{
                mr: 4,
                fontWeight: 900,
                background: 'linear-gradient(135deg, #8B5E3C, #C69C6D)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                textDecoration: 'none',
                display: 'flex',
                alignItems: 'center',
                transition: 'transform 0.3s',
                '&:hover': {
                  transform: 'scale(1.05)',
                },
              }}
            >
              ✨ NCDK
            </Typography>

            {/* Desktop Menu */}
            {!isMobile && (
              <Box sx={{ flexGrow: 1, display: 'flex', gap: 1 }}>
                {menuItems.filter(item => item.show).map((item) => (
                  <Button
                    key={item.text}
                    component={RouterLink}
                    to={item.path}
                    startIcon={item.icon}
                    sx={{
                      color: '#4b3621',
                      borderRadius: 3,
                      px: 2,
                      fontWeight: 600,
                      '&:hover': {
                        background: 'linear-gradient(135deg, rgba(198,156,109,0.15), rgba(255,255,255,0.3))',
                      },
                    }}
                  >
                    {item.text}
                  </Button>
                ))}
              </Box>
            )}

            <Box sx={{ flexGrow: 1 }} />

            {/* User Menu */}
            {token ? (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                {!isMobile && (
                  <Chip
                    avatar={<Avatar sx={{ bgcolor: '#8B5E3C' }}>{username?.[0]?.toUpperCase()}</Avatar>}
                    label={`${username} (${userType})`}
                    onClick={handleMenuOpen}
                    sx={{
                      background: 'rgba(198,156,109,0.15)',
                      border: '1px solid rgba(198,156,109,0.3)',
                      fontWeight: 600,
                      color: '#4b3621',
                      '&:hover': {
                        background: 'rgba(198,156,109,0.25)',
                      },
                    }}
                  />
                )}
                <IconButton onClick={handleMenuOpen} sx={{ color: '#4b3621' }}>
                  <Person />
                </IconButton>
                <Menu
                  anchorEl={anchorEl}
                  open={Boolean(anchorEl)}
                  onClose={handleMenuClose}
                  PaperProps={{
                    sx: {
                      mt: 1,
                      minWidth: 200,
                      borderRadius: 3,
                      background: '#fffdf9',
                      color: '#4b3621',
                    },
                  }}
                >
                  <MenuItem disabled>
                    <Typography variant="body2">{username} ({userType})</Typography>
                  </MenuItem>
                  <Divider />
                  <MenuItem onClick={handleLogout} sx={{ color: '#8B5E3C' }}>
                    <ListItemIcon sx={{ color: '#8B5E3C' }}>
                      <Logout fontSize="small" />
                    </ListItemIcon>
                    Déconnexion
                  </MenuItem>
                </Menu>
              </Box>
            ) : (
              !isMobile && (
                <Box sx={{ display: 'flex', gap: 2 }}>
                  <Button
                    component={RouterLink}
                    to="/login"
                    variant="outlined"
                    startIcon={<Login />}
                    sx={{
                      borderRadius: 3,
                      borderColor: 'rgba(198,156,109,0.5)',
                      color: '#4b3621',
                      '&:hover': {
                        borderColor: '#8B5E3C',
                        background: 'rgba(198,156,109,0.15)',
                      },
                    }}
                  >
                    Connexion
                  </Button>
                  <Button
                    component={RouterLink}
                    to="/register"
                    variant="contained"
                    startIcon={<PersonAdd />}
                    sx={{
                      borderRadius: 3,
                      background: 'linear-gradient(135deg, #8B5E3C, #C69C6D)',
                      color: '#fff',
                      '&:hover': {
                        background: 'linear-gradient(135deg, #a0744a, #d2af7a)',
                      },
                    }}
                  >
                    Inscription
                  </Button>
                </Box>
              )
            )}

            {/* Mobile Menu Button */}
            {isMobile && (
              <IconButton onClick={() => setDrawerOpen(true)} sx={{ color: '#4b3621' }}>
                <MenuIcon />
              </IconButton>
            )}
          </Toolbar>
        </Container>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{
          sx: {
            background: 'linear-gradient(180deg, #fff 0%, #f8f4ef 100%)',
            color: '#4b3621',
          },
        }}
      >
        {drawer}
      </Drawer>
    </>
  );
}

export default Navbar;
