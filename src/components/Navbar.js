import React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Container,
  Avatar,
  IconButton,
  Menu,
  MenuItem,
  Divider,
  Chip
} from '@mui/material';
import {
  School,
  Dashboard,
  People,
  Book,
  Person,
  ListAlt,
  Assessment,
  Logout,
  AccountCircle,
  Menu as MenuIcon
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';

const Navbar = ({ onLogout }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [mobileMenuAnchorEl, setMobileMenuAnchorEl] = React.useState(null);
  const userName = localStorage.getItem('name') || 'User';
  const userEmail = localStorage.getItem('email') || '';

  const handleMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleMobileMenuOpen = (event) => {
    setMobileMenuAnchorEl(event.currentTarget);
  };

  const handleMobileMenuClose = () => {
    setMobileMenuAnchorEl(null);
  };

  const handleLogout = () => {
    handleClose();
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('userId');
    localStorage.removeItem('name');
    localStorage.removeItem('email');
    onLogout();
    navigate('/');
  };

  // Check if current user is lecturer or admin
  const getUserRole = () => {
    const raw = localStorage.getItem('role') || '';
    let roles = [];
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) roles = parsed;
      else if (typeof parsed === 'object' && parsed !== null) roles = Object.values(parsed);
      else roles = [parsed];
    } catch (e) {
      roles = raw.split(',').map(r => r.trim()).filter(Boolean);
    }
    roles = roles.map(r => (r || '').toString().replace(/^ROLE_/, '').toUpperCase());
    return roles.includes('LECTURER') || roles.includes('ADMIN');
  };

  // Build nav items and only include Attendance for lecturers/admins
  const isLecturerOrAdmin = getUserRole();
  const navItems = [
    {
      label: 'Dashboard',
      path: '/dashboard',
      icon: <Dashboard sx={{ fontSize: 20 }} />
    },
    // Only show Students page for lecturers/admins
    ...(isLecturerOrAdmin ? [{
      label: 'Students',
      path: '/students',
      icon: <People sx={{ fontSize: 20 }} />
    }] : []),
    {
      label: 'Courses',
      path: '/courses',
      icon: <Book sx={{ fontSize: 20 }} />
    },
  ];

  if (isLecturerOrAdmin) {
    navItems.push({
      label: 'Attendance',
      path: '/attendance',
      icon: <ListAlt sx={{ fontSize: 20 }} />
    });
  }

  navItems.push({
    label: 'Reports',
    path: '/reports',
    icon: <Assessment sx={{ fontSize: 20 }} />
  });

  // Add Lecturers page for lecturers/admin
  if (isLecturerOrAdmin) {
    // insert Lecturers before Reports
    navItems.splice(navItems.length - 1, 0, {
      label: 'Lecturers',
      path: '/lecturers',
      icon: <Person sx={{ fontSize: 20 }} />
    });
  }

  const isActive = (path) => location.pathname === path;

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{ borderRadius: 0 }}
    >
      <Container
        maxWidth="xl"
        sx={{ borderRadius: 0 }}
      >
        <Toolbar disableGutters sx={{ minHeight: 70, borderRadius: 0 }}>
          {/* Logo and Brand */}
          <Box
            display="flex"
            alignItems="center"
            sx={{
              flexGrow: { xs: 1, md: 0 },
              cursor: 'pointer',
              mr: 4
            }}
            onClick={() => navigate('/dashboard')}
          >
            <Avatar
              sx={{
                mr: 2,
                background: 'linear-gradient(135deg, #ffffff 0%, #f5f5f5 100%)',
                color: '#2196F3',
                width: 40,
                height: 40
              }}
            >
              <School />
            </Avatar>
            <Box>
              <Typography
                variant="h6"
                component="div"
                sx={{
                  fontWeight: 700,
                  fontSize: '1.25rem',
                  lineHeight: 1.2,
                  display: { xs: 'none', sm: 'block' }
                }}
              >
                Student Manager
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  color: 'rgba(255, 255, 255, 0.8)',
                  display: { xs: 'none', md: 'block' }
                }}
              >
                Academic Platform
              </Typography>
            </Box>
          </Box>

          {/* Mobile Menu Icon */}
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            onClick={handleMobileMenuOpen}
            sx={{ display: { xs: 'flex', md: 'none' }, mr: 2 }}
          >
            <MenuIcon />
          </IconButton>

          {/* Navigation Items */}
          <Box
            sx={{
              flexGrow: 1,
              display: { xs: 'none', md: 'flex' },
              gap: 1,
              ml: 2
            }}
          >
            {navItems.map((item) => (
              <Button
                key={item.path}
                startIcon={item.icon}
                onClick={() => navigate(item.path)}
                sx={{
                  color: isActive(item.path) ? '#2196F3' : 'white',
                  backgroundColor: isActive(item.path) ? 'rgba(255, 255, 255, 0.15)' : 'transparent',
                  borderRadius: 2,
                  px: 2,
                  py: 1,
                  mx: 0.5,
                  textTransform: 'none',
                  fontWeight: isActive(item.path) ? 600 : 400,
                  '&:hover': {
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    color: 'white'
                  }
                }}
              >
                {item.label}
              </Button>
            ))}
          </Box>

          {/* Mobile Navigation Menu */}
          <Menu
            id="mobile-menu"
            anchorEl={mobileMenuAnchorEl}
            keepMounted
            open={Boolean(mobileMenuAnchorEl)}
            onClose={handleMobileMenuClose}
            PaperProps={{
              sx: {
                mt: 1,
                width: '100%',
                maxWidth: 300,
                borderRadius: 2,
                boxShadow: '0px 8px 32px rgba(0, 0, 0, 0.12)',
              }
            }}
          >
            {navItems.map((item) => (
              <MenuItem
                key={item.path}
                onClick={() => {
                  navigate(item.path);
                  handleMobileMenuClose();
                }}
                sx={{
                  py: 1.5,
                  color: isActive(item.path) ? '#2196F3' : 'inherit',
                  backgroundColor: isActive(item.path) ? 'rgba(33, 150, 243, 0.08)' : 'transparent',
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  {React.cloneElement(item.icon, {
                    sx: { color: isActive(item.path) ? '#2196F3' : 'inherit' }
                  })}
                  <Typography
                    sx={{
                      fontWeight: isActive(item.path) ? 600 : 400,
                    }}
                  >
                    {item.label}
                  </Typography>
                </Box>
              </MenuItem>
            ))}
          </Menu>

          {/* User Menu */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              ml: { xs: 0, md: 2 }
            }}
          >
            <Chip
              label={getUserRole() ? 'Lecturer' : 'Student'}
              size="small"
              sx={{
                backgroundColor: 'rgba(255, 255, 255, 0.15)',
                color: 'white',
                fontWeight: 500,
                display: { xs: 'none', sm: 'flex' }
              }}
            />
            
            <IconButton
              size="large"
              aria-label="account of current user"
              aria-controls="menu-appbar"
              aria-haspopup="true"
              onClick={handleMenu}
              color="inherit"
              sx={{ p: 1 }}
            >
              <Avatar sx={{ width: 32, height: 32, backgroundColor: 'rgba(255, 255, 255, 0.2)' }}>
                <AccountCircle />
              </Avatar>
            </IconButton>
            
            <Menu
              id="menu-appbar"
              anchorEl={anchorEl}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'right',
              }}
              keepMounted
              transformOrigin={{
                vertical: 'top',
                horizontal: 'right',
              }}
              open={Boolean(anchorEl)}
              onClose={handleClose}
              PaperProps={{
                sx: {
                  mt: 1,
                  minWidth: 220,
                  borderRadius: 2,
                  boxShadow: '0px 8px 32px rgba(0, 0, 0, 0.12)',
                }
              }}
            >
              <Box sx={{ px: 2, py: 1.5 }}>
                <Typography variant="subtitle1" fontWeight={600}>
                  {userName}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  {userEmail}
                </Typography>
              </Box>
              <Divider />
              <MenuItem onClick={handleLogout} sx={{ color: 'error.main', py: 1.5 }}>
                <Logout sx={{ mr: 2, fontSize: 20 }} />
                Logout
              </MenuItem>
            </Menu>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Navbar;