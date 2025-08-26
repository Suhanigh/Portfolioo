import React from 'react';
import { Box, Container, Typography, Button, Grid, useMediaQuery } from '@mui/material';
import { styled, useTheme, keyframes } from '@mui/system';
import { motion } from 'framer-motion';
import { FaLinkedin, FaGithub, FaCode } from 'react-icons/fa';

// Animation keyframes
const float = keyframes`
  0% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
  100% { transform: translateY(0px); }
`;

const glow = keyframes`
  0% { text-shadow: 0 0 10px rgba(25, 118, 210, 0.3); }
  50% { text-shadow: 0 0 20px rgba(25, 118, 210, 0.5); }
  100% { text-shadow: 0 0 10px rgba(25, 118, 210, 0.3); }
`;

const pulse = keyframes`
  0% { box-shadow: 0 0 0 0 rgba(25, 118, 210, 0.4); }
  70% { box-shadow: 0 0 0 10px rgba(25, 118, 210, 0); }
  100% { box-shadow: 0 0 0 0 rgba(25, 118, 210, 0); }
`;

// Styled components
const FloatingPlanet = styled(motion.div)(({ theme }) => ({
  position: 'absolute',
  borderRadius: '50%',
  background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
  animation: `${float} 6s ease-in-out infinite`,
  boxShadow: '0 0 30px rgba(25, 118, 210, 0.4)',
}));

const StyledButton = styled(Button)(({ theme }) => ({
  backgroundColor: 'transparent',
  border: '2px solid #1976d2',
  color: '#1976d2',
  padding: '12px 24px',
  borderRadius: '12px',
  fontWeight: 600,
  fontSize: '1rem',
  fontFamily: '"Inter", "Roboto", "Helvetica", Arial, sans-serif',
  textTransform: 'none',
  letterSpacing: '0.5px',
  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
  '&:hover': {
    backgroundColor: '#1976d2',
    color: '#ffffff',
    transform: 'translateY(-4px)',
    boxShadow: '0 12px 30px rgba(25, 118, 210, 0.3)',
  },
}));

const ProfileImage = styled(Box)(({ theme }) => ({
  width: 180,
  height: 180,
  borderRadius: '50%',
  background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
  padding: '4px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  boxShadow: '0 20px 60px rgba(25, 118, 210, 0.25)',
  position: 'relative',
  animation: `${pulse} 3s infinite`,
  '&::before': {
    content: '""',
    position: 'absolute',
    inset: 0,
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #1976d2, transparent, #42a5f5)',
    animation: 'rotate 4s linear infinite',
  },
  '@keyframes rotate': {
    '0%': { transform: 'rotate(0deg)' },
    '100%': { transform: 'rotate(360deg)' },
  },
}));

const HeroSection: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  return (
    <Box
      component="section"
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        background: 'linear-gradient(135deg, #f8faff 0%, #e3f2fd 50%, #ffffff 100%)',
      }}
    >
      {/* Floating decorative elements */}
      <FloatingPlanet
        sx={{
          width: '80px',
          height: '80px',
          top: '20%',
          left: isMobile ? '5%' : '10%',
          animationDelay: '0s',
          animationDuration: '6s',
        }}
      />
      <FloatingPlanet
        sx={{
          width: '120px',
          height: '60px',
          top: '65%',
          right: isMobile ? '10%' : '20%',
          animationDelay: '1s',
          animationDuration: '8s',
        }}
      />

      <Container maxWidth="lg" sx={{ height: '100%', display: 'flex', alignItems: 'center' }}>
        <Grid container spacing={4} alignItems="center" sx={{ height: '100%' }}>
          <Grid item xs={12} md={6}>
            <Box sx={{ textAlign: { xs: 'center', md: 'left' } }}>
              {/* Professional Profile Image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.1 }}
                style={{ marginBottom: '2rem', display: 'flex', justifyContent: isMobile ? 'center' : 'flex-start' }}
              >
                <ProfileImage>
                  <Box
                    sx={{
                      width: '100%',
                      height: '100%',
                      borderRadius: '50%',
                      background: 'linear-gradient(135deg, #ffffff 0%, #f5f5f5 100%)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '3.5rem',
                      fontWeight: 'bold',
                      color: '#1976d2',
                      fontFamily: '"Inter", "Roboto", "Helvetica", Arial, sans-serif',
                      position: 'relative',
                      zIndex: 1,
                    }}
                  >
                    SG
                  </Box>
                </ProfileImage>
              </motion.div>

              {/* Name and Title */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <Typography
                  variant="h1"
                  component="h1"
                  sx={{
                    mb: 2,
                    background: 'linear-gradient(45deg, #1a1a1a 30%, #1976d2 90%)',
                    backgroundClip: 'text',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    textAlign: isMobile ? 'center' : 'left',
                    fontFamily: '"Inter", "Roboto", "Helvetica", Arial, sans-serif',
                    fontSize: { xs: '2.5rem', sm: '3.5rem', md: '4.5rem' },
                    fontWeight: 700,
                    letterSpacing: '-0.02em',
                    animation: `${glow} 3s ease-in-out infinite`,
                  }}
                >
                  Suhani Ghansyala
                </Typography>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <Typography
                  variant="h4"
                  component="h2"
                  sx={{
                    mb: 4,
                    fontWeight: 400,
                    color: '#666666',
                    textAlign: isMobile ? 'center' : 'left',
                    fontFamily: '"Inter", "Roboto", "Helvetica", Arial, sans-serif',
                  }}
                >
                  Computer Science Student | Full-Stack Developer | AI Enthusiast
                </Typography>
              </motion.div>

              {/* Social Buttons */}
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: isMobile ? 'column' : 'row',
                  alignItems: isMobile ? 'center' : 'flex-start',
                  gap: '1rem',
                }}
              >
                {[
                  { label: 'LinkedIn', icon: <FaLinkedin />, url: 'https://www.linkedin.com/in/suhani-ghansyala-8b5514259/' },
                  { label: 'GitHub', icon: <FaGithub />, url: 'https://github.com/Suhanigh' },
                  { label: 'LeetCode', icon: <FaCode />, url: 'https://leetcode.com/u/suhani_ghansyala/' }
                ].map((social, index) => (
                  <motion.div
                    key={social.label}
                    initial={{ opacity: 0, y: 20, scale: 0.8 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.6 + index * 0.1 }}
                    whileHover={{ 
                      scale: 1.05, 
                      rotate: 2,
                      transition: { duration: 0.2 }
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <StyledButton
                      onClick={() => window.open(social.url, '_blank')}
                      startIcon={social.icon}
                    >
                      {social.label}
                    </StyledButton>
                  </motion.div>
                ))}
              </Box>
            </Box>
          </Grid>

        </Grid>
      </Container>
    </Box>
  );
};

export default HeroSection;
