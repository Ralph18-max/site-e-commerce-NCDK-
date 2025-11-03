
import React, { useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Menu,
  MenuItem,
  IconButton,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';

function Navbar() {
  const token = localStorage.getItem('token');
  const userType = localStorage.getItem('user_type');
  const username = localStorage.getItem('username');

  const [anchorEl, setAnchorEl] = useState(null);
  const handleMenu = (event) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('refresh');
    localStorage.removeItem('user_type');
    localStorage.removeItem('username');
    window.location.href = '/';
  };

  return (
    <AppBar position="static" sx={{ bgcolor: '#333' }}>
      <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
        {/* Logo */}
       <Typography
          variant="h6"
          component={RouterLink}
          to="/"
          sx={{
          textDecoration: 'none',
          color: 'white',
          fontWeight: 'bold',
          fontFamily: '"Helvetica Neue", Arial, sans-serif', // ou autre police clean
          display: 'inline-flex',
          alignItems: 'center',
          gap: 1,
          }}
          >
        
         NCDK
       </Typography>
        {/* Menu pour mobile */}
        <Box sx={{ display: { xs: 'flex', md: 'none' } }}>
          <IconButton color="inherit" onClick={handleMenu}>
            <MenuIcon />
          </IconButton>
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleClose}
          >
            <MenuItem component={RouterLink} to="/" onClick={handleClose}>Accueil</MenuItem>
            <MenuItem component={RouterLink} to="/products" onClick={handleClose}>Produits</MenuItem>
            {!token && (
              <>
                <MenuItem component={RouterLink} to="/login" onClick={handleClose}>Connexion</MenuItem>
                <MenuItem component={RouterLink} to="/register" onClick={handleClose}>Inscription</MenuItem>
              </>
            )}
            {token && userType === 'visiteur' && (
               <>
               <MenuItem component={RouterLink} to="/cart" onClick={handleClose}>Panier</MenuItem>
               <MenuItem component={RouterLink} to="/orders" onClick={handleClose}>Mes Commandes</MenuItem>
              </>
            )}
            {token && userType === 'vendeur' && (
              <MenuItem component={RouterLink} to="/vendor" onClick={handleClose}>Dashboard Vendeur</MenuItem>
            )}
            {token && <MenuItem onClick={() => { handleLogout(); handleClose(); }}>Déconnexion</MenuItem>}
          </Menu>
        </Box>

        {/* Menu pour desktop */}
        <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 2 }}>
          <Button component={RouterLink} to="/" color="inherit">Accueil</Button>
          <Button component={RouterLink} to="/products" color="inherit">Produits</Button>
          {!token && (
            <>
              <Button component={RouterLink} to="/login" color="inherit">Connexion</Button>
              <Button component={RouterLink} to="/register" color="inherit">Inscription</Button>
            </>
          )}
          {token && userType === 'visiteur' && (
            <>
              <Button component={RouterLink} to="/cart" color="inherit">Panier</Button>
              <Button component={RouterLink} to="/orders" color="inherit">Mes Commandes</Button>
            </>
          )}
          {token && userType === 'vendeur' && (
            <Button component={RouterLink} to="/vendor" color="inherit">Dashboard Vendeur</Button>
          )}
          
          {token && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Typography sx={{ color: '#ffeb3b' }}>{username} ({userType})</Typography>
              <Button onClick={handleLogout} variant="contained" color="error" size="small">
                Déconnexion
              </Button>
            </Box>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
