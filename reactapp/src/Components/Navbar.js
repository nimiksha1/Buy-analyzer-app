import React, { useState, useEffect } from "react";
import { 
  AppBar, 
  Toolbar, 
  Typography, 
  Button, 
  Box,
  IconButton,
  Menu,
  MenuItem,
  Avatar,
  Drawer,
  List,
  ListItem,
  ListItemText,
  useMediaQuery,
  useTheme
} from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import MenuIcon from '@mui/icons-material/Menu';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import BugReportIcon from '@mui/icons-material/BugReport';
import LogoutIcon from '@mui/icons-material/Logout';
import DashboardIcon from '@mui/icons-material/Dashboard';
import HomeIcon from '@mui/icons-material/Home';
import InfoIcon from '@mui/icons-material/Info';
import NotificationBell from './NotificationBell';


export default function Navbar() {
  const [anchorEl, setAnchorEl] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  useEffect(() => {
    const loggedInUser = localStorage.getItem('loggedInUser');
    if (loggedInUser) {
      setUser(JSON.parse(loggedInUser));
    }

    const handleStorageChange = () => {
      const updatedUser = localStorage.getItem('loggedInUser');
      setUser(updatedUser ? JSON.parse(updatedUser) : null);
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const handleProfileMenuOpen = (event) => setAnchorEl(event.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);

  const handleLogout = () => {
    localStorage.removeItem('loggedInUser');
    setUser(null);
    handleMenuClose();
    navigate('/');
  };

  const handleDrawerToggle = () => setMobileOpen(!mobileOpen);

  // Navbar links (Dashboard always included)
  const navItems = [
    { name: 'Home', path: '/', icon: <HomeIcon /> },
    { name: 'About', path: '/about', icon: <InfoIcon /> },
    { name: 'Dashboard', path: '/dashboard', icon: <DashboardIcon /> },
    ...(user
      ? [
          { name: 'Logout', action: handleLogout, icon: <LogoutIcon /> }
        ]
      : [
          { name: 'Login', path: '/login', icon: <AccountCircleIcon /> },
          { name: 'Sign Up', path: '/signup', icon: <AccountCircleIcon /> }
        ])
  ];

  const drawer = (
    <Box sx={{ width: 250, bgcolor: '#1a1a2e', height: '100%', color: 'white' }}>
      <Box sx={{ p: 2, borderBottom: '1px solid #333' }}>
        <Typography variant="h6" sx={{ color: '#4A90E2', fontWeight: 'bold' }}>
          🐛 BugAnalyzer
        </Typography>
      </Box>
      <List>
        {navItems.map((item) => (
          <ListItem 
            button 
            key={item.name} 
            component={item.path ? Link : "button"} 
            to={item.path || undefined}
            onClick={item.action ? item.action : handleDrawerToggle}
            sx={{
              '&:hover': {
                bgcolor: item.name === "Logout" 
                  ? 'rgba(244, 67, 54, 0.1)' 
                  : 'rgba(74, 144, 226, 0.1)',
                borderLeft: item.name === "Logout"
                  ? '3px solid #f44336'
                  : '3px solid #4A90E2'
              }
            }}
          >
            <Box sx={{ mr: 2, color: item.name === "Logout" ? "#f44336" : "#4A90E2" }}>
              {item.icon}
            </Box>
            <ListItemText primary={item.name} />
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <>
      <AppBar 
        position="fixed" 
        sx={{ 
          background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
          backdropFilter: 'blur(10px)',
          boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
          borderBottom: '1px solid rgba(255,255,255,0.1)'
        }}
      >
        <Toolbar sx={{ px: { xs: 2, md: 4 } }}>
          {/* Mobile Menu Button */}
          {isMobile && (
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ mr: 2, color: 'white' }}
            >
              <MenuIcon />
            </IconButton>
          )}

          {/* Brand Logo - stays left */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <BugReportIcon sx={{ color: '#4A90E2', mr: 1, fontSize: 28 }} />
              <Typography 
                variant="h5" 
                component={Link}
                to="/"
                sx={{ 
                  color: 'white',
                  fontWeight: 'bold',
                  textDecoration: 'none',
                  fontFamily: "'Poppins', sans-serif",
                  '&:hover': { color: '#4A90E2' },
                  transition: 'color 0.3s ease'
                }}
              >
                BugAnalyzer
              </Typography>
            </Box>
          </motion.div>

          {/* Links aligned right */}
          {!isMobile && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, ml: 'auto' }}>
              {navItems.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  {item.action ? (
                    <Button
                      onClick={item.action}
                      startIcon={item.icon}
                      sx={{
                        color: 'white',
                        fontWeight: '500',
                        textTransform: 'none',
                        px: 2,
                        py: 1,
                        borderRadius: 2,
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          backgroundColor: 'rgba(244, 67, 54, 0.1)',
                          color: '#f44336',
                          transform: 'translateY(-2px)'
                        }
                      }}
                    >
                      {item.name}
                    </Button>
                  ) : (
                    <Button
                      component={Link}
                      to={item.path}
                      startIcon={item.icon}
                      sx={{
                        color: 'white',
                        fontWeight: '500',
                        textTransform: 'none',
                        px: 2,
                        py: 1,
                        borderRadius: 2,
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          backgroundColor: 'rgba(74, 144, 226, 0.1)',
                          color: '#4A90E2',
                          transform: 'translateY(-2px)'
                        }
                      }}
                    >
                      {item.name}
                    </Button>
                  )}
                </motion.div>
              ))}

              {/* Notification Bell */}
              {user && <NotificationBell />}

              {/* User Profile Menu (optional, still visible) */}
              {user && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                >
                  <IconButton
                    size="large"
                    edge="end"
                    aria-label="account of current user"
                    aria-controls="primary-search-account-menu"
                    aria-haspopup="true"
                    onClick={handleProfileMenuOpen}
                    sx={{ 
                      ml: 2,
                      '&:hover': { transform: 'scale(1.1)' },
                      transition: 'transform 0.2s ease'
                    }}
                  >
                    <Avatar 
                      sx={{ 
                        bgcolor: '#4A90E2',
                        width: 40,
                        height: 40,
                        fontSize: '1rem',
                        fontWeight: 'bold'
                      }}
                    >
                      {user.username?.charAt(0).toUpperCase()}
                    </Avatar>
                  </IconButton>
                </motion.div>
              )}
            </Box>
          )}
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': { boxSizing: 'border-box', width: 250 }
        }}
      >
        {drawer}
      </Drawer>

      {/* Profile Menu */}
      <Menu
        anchorEl={anchorEl}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        keepMounted
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        PaperProps={{
          sx: {
            bgcolor: '#1a1a2e',
            color: 'white',
            border: '1px solid #333',
            borderRadius: 2,
            mt: 1
          }
        }}
      >
        <MenuItem disabled sx={{ color: '#4A90E2', fontWeight: 'bold' }}>
          {user?.username} ({user?.role})
        </MenuItem>
        <MenuItem 
          onClick={() => {
            handleMenuClose();
            const role = user?.role?.toLowerCase();
            if (role === 'tester') navigate('/tester');
            else if (role === 'developer') navigate('/developer');
            else if (role === 'admin') navigate('/admin');
            else navigate('/dashboard');
          }}
          sx={{ '&:hover': { bgcolor: 'rgba(74, 144, 226, 0.1)' } }}
        >
          <DashboardIcon sx={{ mr: 1 }} /> {user?.role} Dashboard
        </MenuItem>
        <MenuItem 
          onClick={handleLogout}
          sx={{ '&:hover': { bgcolor: 'rgba(244, 67, 54, 0.1)' } }}
        >
          <LogoutIcon sx={{ mr: 1 }} /> Logout
        </MenuItem>
      </Menu>

      {/* Spacer for fixed navbar */}
      <Toolbar />
    </>
  );
}
