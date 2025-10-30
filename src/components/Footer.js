import React from 'react';
import {
  Box,
  Container,
  Typography,
  Link,
  Divider,
  IconButton,
  Grid,
  useTheme,
  useMediaQuery,
  Avatar,
  Stack,
  Paper
} from '@mui/material';
import {
  School,
  Email,
  Phone,
  LocationOn,
  Facebook,
  Twitter,
  LinkedIn,
  GitHub,
  People,
  Book,
  TrendingUp,
  Security,
  Settings,
  Code,
  Favorite,
  ArrowForward,
  Dashboard,
  Person,
  EventNote,
  Assessment
} from '@mui/icons-material';

const Footer = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const stats = [
    { 
      icon: <People sx={{ fontSize: 28 }} />, 
      label: 'Active Students', 
      value: '1,200+',
      gradient: 'linear-gradient(135deg, #2196F3 0%, #1976D2 100%)'
    },
    { 
      icon: <Book sx={{ fontSize: 28 }} />, 
      label: 'Courses Managed', 
      value: '150+',
      gradient: 'linear-gradient(135deg, #4CAF50 0%, #388E3C 100%)'
    },
    { 
      icon: <TrendingUp sx={{ fontSize: 28 }} />, 
      label: 'Attendance Rate', 
      value: '95%',
      gradient: 'linear-gradient(135deg, #FF9800 0%, #F57C00 100%)'
    },
    { 
      icon: <Security sx={{ fontSize: 28 }} />, 
      label: 'System Uptime', 
      value: '99.9%',
      gradient: 'linear-gradient(135deg, #9C27B0 0%, #7B1FA2 100%)'
    },
  ];

  const features = [
    { 
      icon: <Security />, 
      title: 'Secure Platform', 
      description: 'End-to-end encrypted data protection',
      color: '#4CAF50'
    },
    { 
      icon: <Settings />, 
      title: '24/7 Support', 
      description: 'Round-the-clock technical assistance',
      color: '#FF9800'
    },
    { 
      icon: <Code />, 
      title: 'Modern Technology', 
      description: 'Built with latest frameworks',
      color: '#2196F3'
    },
  ];

  const navigationLinks = [
    { label: 'Dashboard', href: '/dashboard', icon: <Dashboard /> },
    { label: 'Students', href: '/students', icon: <People /> },
    { label: 'Courses', href: '/courses', icon: <Book /> },
    { label: 'Lecturers', href: '/lecturers', icon: <Person /> },
    { label: 'Attendance', href: '/attendance', icon: <EventNote /> },
    { label: 'Reports', href: '/reports', icon: <Assessment /> },
  ];

  const supportLinksLeft = [
    { label: 'Help Center', href: '#' },
    { label: 'Documentation', href: '#' },
    { label: 'Contact Support', href: '#' },
  ];

  const supportLinksRight = [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
    { label: 'Cookie Policy', href: '#' },
  ];

  return (
    <Box
      component="footer"
      sx={{
        background: 'linear-gradient(135deg, #1e293b 0%, #334155 100%)',
        color: 'white',
        py: 8,
        mt: 'auto',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background Pattern */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.03"%3E%3Ccircle cx="30" cy="30" r="30"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
          opacity: 0.1,
        }}
      />

      <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1, px: { xs: 2, sm: 3, md: 4, lg: 6 } }}>
        {/* Header Section */}
        <Box textAlign="center" mb={8}>
          <Paper
            elevation={8}
            sx={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: 4,
              p: { xs: 4, sm: 5, md: 6 },
              backdropFilter: 'blur(10px)',
              mx: 'auto',
              mb: 6,
              width: '100%',
              maxWidth: 800,
            }}
          >
            <Box
              display="flex"
              alignItems="center"
              justifyContent="center"
              mb={3}
              flexDirection={{ xs: 'column', sm: 'row' }}
              gap={{ xs: 2, sm: 0 }}
            >
              <Box
                sx={{
                  width: { xs: 60, sm: 80 },
                  height: { xs: 60, sm: 80 },
                  borderRadius: 4,
                  background: 'linear-gradient(135deg, #2196F3 0%, #1976D2 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mb: { xs: 2, sm: 0 },
                  mr: { xs: 0, sm: 3 },
                  boxShadow: '0px 12px 32px rgba(33, 150, 243, 0.4)',
                }}
              >
                <School sx={{ color: 'white', fontSize: { xs: 32, sm: 48 } }} />
              </Box>
              <Box textAlign={{ xs: 'center', sm: 'left' }}>
                <Typography
                  variant={{ xs: 'h4', sm: 'h3' }}
                  sx={{
                    fontWeight: 800,
                    color: 'white',
                    lineHeight: 1.2,
                    mb: 1,
                  }}
                >
                  Student Attendance Management System
                </Typography>
                <Typography
                  variant={{ xs: 'h6', sm: 'h6' }}
                  sx={{
                    color: 'rgba(255, 255, 255, 0.8)',
                    fontWeight: 400,
                  }}
                >
                  Modern Academic Solutions
                </Typography>
              </Box>
            </Box>
            <Typography
              variant={{ xs: 'body2', sm: 'body1' }}
              sx={{
                color: 'rgba(255, 255, 255, 0.9)',
                lineHeight: 1.8,
                maxWidth: 600,
                mx: 'auto',
              }}
            >
              Empowering educational institutions with comprehensive student management solutions.
              Track attendance, manage courses, and generate insights with our cutting-edge platform.
            </Typography>
          </Paper>
        </Box>

        {/* Statistics Section */}
        <Box mb={8}>
          <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3, md: 4 }, textAlign: 'center', mb: 4 }}>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 800,
                color: 'white',
                mb: 1,
              }}
            >
              Platform Statistics
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: 'rgba(255, 255, 255, 0.8)',
                fontSize: '1.1rem',
              }}
            >
              Real-time metrics and performance indicators
            </Typography>
          </Container>
          
          <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3, md: 4 } }}>
            <Grid container spacing={4} justifyContent="center">
              {stats.map((stat, index) => (
                <Grid item xs={12} sm={6} md={3} key={index}>
                  <Paper
                    elevation={6}
                    sx={{
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      borderRadius: 3,
                      textAlign: 'center',
                      p: { xs: 3, sm: 4 },
                      transition: 'all 0.3s ease',
                      backdropFilter: 'blur(10px)',
                      height: '100%',
                      width: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center',
                      '&:hover': {
                        transform: 'translateY(-8px)',
                        background: 'rgba(255, 255, 255, 0.08)',
                        boxShadow: '0px 20px 40px rgba(0, 0, 0, 0.3)',
                      }
                    }}
                  >
                    <Avatar
                      sx={{
                        background: stat.gradient,
                        width: { xs: 56, sm: 64, md: 72 },
                        height: { xs: 56, sm: 64, md: 72 },
                        mx: 'auto',
                        mb: 3,
                        boxShadow: '0px 8px 24px rgba(33, 150, 243, 0.4)',
                      }}
                    >
                      {stat.icon}
                    </Avatar>
                    <Typography
                      variant={{ xs: 'h5', sm: 'h4', md: 'h3' }}
                      fontWeight="bold"
                      sx={{
                        color: 'white',
                        mb: 1,
                        background: stat.gradient,
                        backgroundClip: 'text',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                      }}
                    >
                      {stat.value}
                    </Typography>
                    <Typography variant={{ xs: 'body1', sm: 'h6', md: 'h6' }} sx={{ color: 'rgba(255, 255, 255, 0.8)' }}>
                      {stat.label}
                    </Typography>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Container>
        </Box>

        {/* Separate Features Cards Section */}
        <Container
          maxWidth={false}
          sx={{
            px: { xs: 1, sm: 2, md: 3 },
            maxWidth: { xs: '100%', md: 'lg' }
          }}
        >
          <Typography
            variant="h4"
            textAlign="center"
            sx={{
              fontWeight: 800,
              color: 'white',
              mb: 6,
            }}
          >
            Key Features
          </Typography>
          
          <Grid
            container
            spacing={{ xs: 2, sm: 3, md: 4 }}
            alignItems="stretch"
            justifyContent="center"
            sx={{ px: { xs: 0, sm: 1 } }}
          >
            {features.map((feature, index) => (
              <Grid item xs={12} md={4} key={index}>
                <Paper
                  elevation={7}
                  sx={{
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: 3,
                    p: { xs: 4, sm: 4 },
                    textAlign: 'center',
                    transition: 'all 0.3s ease',
                    backdropFilter: 'blur(10px)',
                    height: '100%',
                    width: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    mx: 0,
                    boxSizing: 'border-box',
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      background: 'rgba(255, 255, 255, 0.08)',
                      boxShadow: '0px 20px 40px rgba(0, 0, 0, 0.3)',
                    }
                  }}
                >
                  <Avatar
                    sx={{
                      backgroundColor: 'rgba(255, 255, 255, 0.1)',
                      width: { xs: 64, sm: 64, md: 72 },
                      height: { xs: 64, sm: 64, md: 72 },
                      mx: 'auto',
                      mb: 3,
                      color: feature.color,
                      boxShadow: '0px 8px 24px rgba(33, 150, 243, 0.2)',
                    }}
                  >
                    {feature.icon}
                  </Avatar>
                  <Typography
                    variant={{ xs: 'h5', sm: 'h5', md: 'h5' }}
                    fontWeight="700"
                    color="white"
                    mb={2}
                  >
                    {feature.title}
                  </Typography>
                  <Typography
                    variant={{ xs: 'body1', sm: 'body1', md: 'body1' }}
                    sx={{
                      color: 'rgba(255, 255, 255, 0.8)',
                      lineHeight: 1.6
                    }}
                  >
                    {feature.description}
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Container>

        {/* Main Footer Content */}
        <Container maxWidth="xl" sx={{ mt: 8, px: { xs: 2, sm: 3, md: 4, lg: 6 } }}>
          {/* Mobile layout - Navigation bar with icons */}
          <Box
            display={{ xs: 'flex', sm: 'flex', md: 'none', lg: 'none' }}
            justifyContent="space-between"
            alignItems="center"
            mb={6}
            sx={{
              width: '100%',
              overflow: 'auto',
              py: 2,
              px: 1,
              background: 'rgba(255, 255, 255, 0.02)',
              borderRadius: 3,
              border: '1px solid rgba(255, 255, 255, 0.1)',
            }}
          >
            {navigationLinks.map((link, index) => (
              <Link
                key={index}
                href={link.href}
                sx={{
                  color: 'rgba(255, 255, 255, 0.8)',
                  textDecoration: 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 0.5,
                  py: 1.5,
                  px: 1,
                  borderRadius: 2,
                  transition: 'all 0.3s ease',
                  flexShrink: 0,
                  minWidth: '70px',
                  '&:hover': {
                    color: '#2196F3',
                    backgroundColor: 'rgba(33, 150, 243, 0.1)',
                    transform: 'translateY(-3px)',
                  },
                }}
              >
                <Box sx={{
                  color: 'inherit',
                  '& svg': { fontSize: 28 }
                }}>
                  {link.icon}
                </Box>
                <Typography
                  variant="body2"
                  sx={{
                    fontSize: '0.75rem',
                    textAlign: 'center',
                    fontWeight: 500,
                    lineHeight: 1.2
                  }}
                >
                  {link.label}
                </Typography>
              </Link>
            ))}
          </Box>

          {/* Mobile layout - Better organized stacked layout */}
          <Box
            display={{ xs: 'block', sm: 'block', md: 'none', lg: 'none' }}
            mb={6}
          >
            {/* Contact Section - Top */}
            <Box
              sx={{
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: 3,
                p: { xs: 3, sm: 4 },
                mb: 4,
                textAlign: 'center',
              }}
            >
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 800,
                  color: 'white',
                  mb: 3,
                }}
              >
                📧 Connect With Us
              </Typography>
              
              {/* Social Links */}
              <Stack
                direction="row"
                spacing={2}
                mb={3}
                justifyContent="center"
              >
                {[
                  { icon: <Facebook />, color: '#1877F2' },
                  { icon: <Twitter />, color: '#1DA1F2' },
                  { icon: <LinkedIn />, color: '#0A66C2' },
                  { icon: <GitHub />, color: '#ffffff' },
                ].map((social, index) => (
                  <IconButton
                    key={index}
                    size="medium"
                    sx={{
                      color: 'rgba(255, 255, 255, 0.7)',
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        color: social.color,
                        backgroundColor: 'rgba(33, 150, 243, 0.1)',
                        transform: 'translateY(-2px)',
                      },
                    }}
                  >
                    {social.icon}
                  </IconButton>
                ))}
              </Stack>

              {/* Contact Information */}
              <Stack spacing={2}>
                <Box display="flex" alignItems="center" justifyContent="center" gap={2}>
                  <Avatar sx={{ backgroundColor: 'rgba(33, 150, 243, 0.2)', width: 32, height: 32 }}>
                    <Email sx={{ color: '#2196F3', fontSize: 16 }} />
                  </Avatar>
                  <Typography variant="body2" fontWeight="600" color="white">
                    jayfcode@gmail.com
                  </Typography>
                </Box>

                <Box display="flex" alignItems="center" justifyContent="center" gap={2}>
                  <Avatar sx={{ backgroundColor: 'rgba(76, 175, 80, 0.2)', width: 32, height: 32 }}>
                    <Phone sx={{ color: '#4CAF50', fontSize: 16 }} />
                  </Avatar>
                  <Typography variant="body2" fontWeight="600" color="white">
                    +250 780 936 645
                  </Typography>
                </Box>

                <Box display="flex" alignItems="center" justifyContent="center" gap={2}>
                  <Avatar sx={{ backgroundColor: 'rgba(255, 152, 0, 0.2)', width: 32, height: 32 }}>
                    <LocationOn sx={{ color: '#FF9800', fontSize: 16 }} />
                  </Avatar>
                  <Typography variant="body2" fontWeight="600" color="white">
                    Kigali, Rwanda
                  </Typography>
                </Box>
              </Stack>
            </Box>

            {/* Support & Legal and Navigation - Two columns below */}
            <Box
              display="flex"
              justifyContent="space-between"
              alignItems="flex-start"
              sx={{
                gap: { xs: 2, sm: 3 },
              }}
            >
              {/* Support & Legal - Two Column Layout */}
              <Box flex={1}>
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 800,
                    color: 'white',
                    mb: 2,
                    textAlign: 'left',
                  }}
                >
                  🔧 Support & Legal
                </Typography>
                <Box display="flex" justifyContent="space-between" gap={2}>
                  {/* Left Column */}
                  <Box flex={1}>
                    <Stack spacing={1.5}>
                      {supportLinksLeft.map((link, index) => (
                        <Link
                          key={index}
                          href={link.href}
                          sx={{
                            color: 'rgba(255, 255, 255, 0.8)',
                            textDecoration: 'none',
                            fontSize: '0.85rem',
                            fontWeight: 500,
                            transition: 'all 0.3s ease',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1,
                            py: 0.5,
                            px: 1,
                            borderRadius: 1.5,
                            '&:hover': {
                              color: '#2196F3',
                              backgroundColor: 'rgba(33, 150, 243, 0.1)',
                              transform: 'translateX(4px)',
                            },
                          }}
                        >
                          <ArrowForward sx={{ fontSize: 12, opacity: 0.6 }} />
                          {link.label}
                        </Link>
                      ))}
                    </Stack>
                  </Box>
                  
                  {/* Right Column */}
                  <Box flex={1}>
                    <Stack spacing={1.5}>
                      {supportLinksRight.map((link, index) => (
                        <Link
                          key={index}
                          href={link.href}
                          sx={{
                            color: 'rgba(255, 255, 255, 0.8)',
                            textDecoration: 'none',
                            fontSize: '0.85rem',
                            fontWeight: 500,
                            transition: 'all 0.3s ease',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1,
                            py: 0.5,
                            px: 1,
                            borderRadius: 1.5,
                            '&:hover': {
                              color: '#2196F3',
                              backgroundColor: 'rgba(33, 150, 243, 0.1)',
                              transform: 'translateX(4px)',
                            },
                          }}
                        >
                          <ArrowForward sx={{ fontSize: 12, opacity: 0.6 }} />
                          {link.label}
                        </Link>
                      ))}
                    </Stack>
                  </Box>
                </Box>
              </Box>

              {/* Navigation Links - RIGHT - Hidden on mobile */}
              <Box flex={1} display={{ xs: 'none', sm: 'block' }}>
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 800,
                    color: 'white',
                    mb: 2,
                    textAlign: 'right',
                  }}
                >
                  🧭 Navigation
                </Typography>
                <Stack spacing={1.5}>
                  {navigationLinks.map((link, index) => (
                    <Link
                      key={index}
                      href={link.href}
                      sx={{
                        color: 'rgba(255, 255, 255, 0.8)',
                        textDecoration: 'none',
                        fontSize: '0.85rem',
                        fontWeight: 500,
                        transition: 'all 0.3s ease',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1,
                        py: 0.5,
                        px: 1,
                        borderRadius: 1.5,
                        justifyContent: 'flex-end',
                        '&:hover': {
                          color: '#2196F3',
                          backgroundColor: 'rgba(33, 150, 243, 0.1)',
                          transform: 'translateX(-4px)',
                        },
                      }}
                    >
                      {link.label}
                      <ArrowForward sx={{ fontSize: 12, opacity: 0.6 }} />
                    </Link>
                  ))}
                </Stack>
              </Box>
            </Box>
          </Box>

          {/* Desktop layout - 3 column layout */}
          <Box
            display={{ xs: 'none', sm: 'none', md: 'flex', lg: 'flex' }}
            justifyContent="space-between"
            alignItems="flex-start"
            gap={3}
          >
            {/* Connect With Us - LEFT */}
            <Box
              flex={1}
              sx={{
                textAlign: 'left'
              }}
            >
              <Box mb={3}>
                <Typography
                  variant="h5"
                  sx={{
                    fontWeight: 800,
                    color: 'white',
                  }}
                >
                  Connect With Us
                </Typography>
              </Box>
              
              {/* Social Links */}
              <Stack
                direction="row"
                spacing={2}
                mb={3}
                justifyContent="flex-start"
              >
                {[
                  { icon: <Facebook />, color: '#1877F2' },
                  { icon: <Twitter />, color: '#1DA1F2' },
                  { icon: <LinkedIn />, color: '#0A66C2' },
                  { icon: <GitHub />, color: '#ffffff' },
                ].map((social, index) => (
                  <IconButton
                    key={index}
                    size="large"
                    sx={{
                      color: 'rgba(255, 255, 255, 0.7)',
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        color: social.color,
                        backgroundColor: 'rgba(33, 150, 243, 0.1)',
                        transform: 'translateY(-2px)',
                      },
                    }}
                  >
                    {social.icon}
                  </IconButton>
                ))}
              </Stack>

              {/* Contact Information */}
              <Stack spacing={2}>
                <Box display="flex" alignItems="center" gap={2}>
                  <Avatar sx={{ backgroundColor: 'rgba(33, 150, 243, 0.2)', width: 32, height: 32 }}>
                    <Email sx={{ color: '#2196F3', fontSize: 16 }} />
                  </Avatar>
                  <Box>
                    <Typography variant="body2" fontWeight="600" color="white">
                      Email: jayfcode@gmail.com
                    </Typography>
                  </Box>
                </Box>

                <Box display="flex" alignItems="center" gap={2}>
                  <Avatar sx={{ backgroundColor: 'rgba(76, 175, 80, 0.2)', width: 32, height: 32 }}>
                    <Phone sx={{ color: '#4CAF50', fontSize: 16 }} />
                  </Avatar>
                  <Box>
                    <Typography variant="body2" fontWeight="600" color="white">
                      Phone: +250 780 936 645
                    </Typography>
                  </Box>
                </Box>

                <Box display="flex" alignItems="center" gap={2}>
                  <Avatar sx={{ backgroundColor: 'rgba(255, 152, 0, 0.2)', width: 32, height: 32 }}>
                    <LocationOn sx={{ color: '#FF9800', fontSize: 16 }} />
                  </Avatar>
                  <Box>
                    <Typography variant="body2" fontWeight="600" color="white">
                      Location: Kigali, Rwanda
                    </Typography>
                  </Box>
                </Box>
              </Stack>
            </Box>

            {/* Support & Legal - CENTER - Original Desktop Layout */}
            <Box
              flex={1}
              sx={{
                textAlign: 'center'
              }}
            >
              <Box mb={3}>
                <Typography
                  variant="h5"
                  sx={{
                    fontWeight: 800,
                    color: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 1.5,
                  }}
                >
                  🔧 Support & Legal
                </Typography>
              </Box>
              <Stack spacing={2}>
                {[...supportLinksLeft, ...supportLinksRight].map((link, index) => (
                  <Link
                    key={index}
                    href={link.href}
                    sx={{
                      color: 'rgba(255, 255, 255, 0.8)',
                      textDecoration: 'none',
                      fontSize: '1rem',
                      fontWeight: 500,
                      transition: 'all 0.3s ease',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 1.5,
                      py: 1,
                      px: 2,
                      borderRadius: 2,
                      '&:hover': {
                        color: '#2196F3',
                        backgroundColor: 'rgba(33, 150, 243, 0.1)',
                        transform: 'translateX(8px)',
                      },
                    }}
                  >
                    <ArrowForward sx={{ fontSize: 16, opacity: 0.6 }} />
                    {link.label}
                  </Link>
                ))}
              </Stack>
            </Box>

            {/* Navigation Links - RIGHT */}
            <Box
              flex={1}
              sx={{
                textAlign: 'right'
              }}
            >
              <Box mb={3}>
                <Typography
                  variant="h5"
                  sx={{
                    fontWeight: 800,
                    color: 'white',
                  }}
                >
                  Navigation
                </Typography>
              </Box>
              <Stack spacing={2}>
                {navigationLinks.map((link, index) => (
                  <Link
                    key={index}
                    href={link.href}
                    sx={{
                      color: 'rgba(255, 255, 255, 0.8)',
                      textDecoration: 'none',
                      fontSize: '1rem',
                      fontWeight: 500,
                      transition: 'all 0.3s ease',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1.5,
                      py: 1,
                      px: 2,
                      borderRadius: 2,
                      justifyContent: 'flex-end',
                      '&:hover': {
                        color: '#2196F3',
                        backgroundColor: 'rgba(33, 150, 243, 0.1)',
                        transform: 'translateX(-8px)',
                      },
                    }}
                  >
                    {link.label}
                    <ArrowForward sx={{ fontSize: 16, opacity: 0.6 }} />
                  </Link>
                ))}
              </Stack>
            </Box>
          </Box>
        </Container>

        <Divider
          sx={{
            my: 6,
            borderColor: 'rgba(255, 255, 255, 0.2)',
          }}
        />

        {/* Bottom Footer */}
        <Box
          display="flex"
          flexDirection={{ xs: 'column', sm: 'row' }}
          justifyContent="space-between"
          alignItems={{ xs: 'center', sm: 'center' }}
          gap={{ xs: 3, sm: 4 }}
          sx={{ width: '100%' }}
        >
          <Box textAlign={{ xs: 'center', sm: 'left' }} sx={{ width: { xs: '100%', sm: 'auto' } }}>
            <Typography
              variant={{ xs: 'h6', sm: 'h5' }}
              sx={{
                color: 'white',
                fontWeight: 700,
                mb: 1,
              }}
            >
              © 2025 Student Attendance Management System
            </Typography>
            <Typography
              variant={{ xs: 'body2', sm: 'body1' }}
              sx={{
                color: 'rgba(255, 255, 255, 0.8)',
              }}
            >
              Developed with <Favorite sx={{ color: '#FFD700', fontSize: { xs: 16, sm: 20 }, mx: 0.5 }} /> by jaycode
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: 'rgba(255, 255, 255, 0.7)',
                fontSize: { xs: '0.8rem', sm: '0.9rem' },
              }}
            >
              <Link href="mailto:jayfcode@gmail.com" sx={{ color: '#2196F3', fontWeight: 600 }}>
                jayfcode@gmail.com
              </Link> | Building the future of education technology
            </Typography>
          </Box>
          
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={{ xs: 2, sm: 4 }}
            sx={{ width: { xs: '100%', sm: 'auto' } }}
            alignItems="center"
          >
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((policy, index) => (
              <Link
                key={index}
                href="#"
                sx={{
                  color: 'rgba(255, 255, 255, 0.8)',
                  textDecoration: 'none',
                  fontSize: { xs: '0.9rem', sm: '1rem' },
                  fontWeight: 500,
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    color: '#2196F3',
                    transform: 'translateY(-2px)',
                  },
                }}
              >
                {policy}
              </Link>
            ))}
          </Stack>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;