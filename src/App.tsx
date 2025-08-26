import React from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { Box, Container, Typography } from '@mui/material';
import HeroSection from './components/HeroSection.tsx';
import AboutSection from './components/AboutSection.tsx';
import NavBar from './components/NavBar.tsx';
import JourneySection from './components/JourneySection.tsx';
import ProjectsSection from './components/ProjectsSection.tsx';
import SkillsSection from './components/SkillsSection.tsx';
import ExperienceSection from './components/ExperienceSection.tsx';
import ContactSection from './components/ContactSection.tsx';


// Professional Blue & White theme
const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1976d2',
      light: '#42a5f5',
      dark: '#1565c0',
    },
    secondary: {
      main: '#2196f3',
      light: '#64b5f6',
      dark: '#0d47a1',
    },
    background: {
      default: '#fafafa',
      paper: '#ffffff',
    },
    text: {
      primary: '#1a1a1a',
      secondary: '#666666',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", Arial, sans-serif',
    h1: {
      fontWeight: 700,
      fontSize: '4.5rem',
      color: '#1a1a1a',
      fontFamily: '"Inter", "Roboto", "Helvetica", Arial, sans-serif',
    },
    h2: {
      fontWeight: 600,
      fontSize: '3rem',
      marginBottom: '2rem',
      color: '#1a1a1a',
      fontFamily: '"Inter", "Roboto", "Helvetica", Arial, sans-serif',
    },
    h3: {
      fontFamily: '"Inter", "Roboto", "Helvetica", Arial, sans-serif',
      fontWeight: 500,
      color: '#1a1a1a',
    },
    body1: {
      fontFamily: '"Inter", "Roboto", "Helvetica", Arial, sans-serif',
      color: '#1a1a1a',
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        'html, body': {
          scrollBehavior: 'smooth',
        },
        '::selection': {
          background: 'rgba(25, 118, 210, 0.3)',
        },
        '::-webkit-scrollbar': {
          width: '8px',
        },
        '::-webkit-scrollbar-track': {
          background: '#f5f5f5',
        },
        '::-webkit-scrollbar-thumb': {
          background: '#1976d2',
          borderRadius: '4px',
          '&:hover': {
            background: '#1565c0',
          },
        },
      },
    },
  },
});


const SectionTitle: React.FC<{ title: string }> = ({ title }) => {
  return (
    <Typography
      variant="h2"
      component="h2"
      sx={{
        textAlign: 'center',
        mb: 6,
        color: '#1a1a1a',
        fontWeight: 700,
      }}
    >
      {title}
    </Typography>
  );
};

const App: React.FC = () => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <NavBar />
      <Box
        sx={{
          minHeight: '100vh',
          background: 'linear-gradient(135deg, #fafafa 0%, #f0f8ff 100%)',
          color: theme.palette.text.primary,
          position: 'relative',
          overflowX: 'hidden',
        }}
      >
        
        {/* Main Content */}
        <Box
          component="main"
          sx={{
            position: 'relative',
            zIndex: 2,
            pt: { xs: 8, md: 10 },
          }}
        >
          <HeroSection />
          
          <AboutSection />
          
          {/* Journey Section */}
          <JourneySection />
          
          {/* Experience Section */}
          <ExperienceSection />
          
          {/* Projects Section (Netflix-style rows) */}
          <ProjectsSection />
          
          {/* Skills Section */}
          <SkillsSection />
          
          {/* Contact Section */}
          <ContactSection />
          
          {/* Footer */}
          <Box 
            component="footer" 
            sx={{ 
              py: 4, 
              textAlign: 'center',
              position: 'relative',
              '&:before': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: '50%',
                transform: 'translateX(-50%)',
                width: '200px',
                height: '2px',
                background: 'linear-gradient(90deg, transparent, #1976d2, transparent)',
              },
            }}
          >
            <Typography variant="body2" color="text.secondary">
              {new Date().getFullYear()} Suhani Ghansyala. All rights reserved.
            </Typography>
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  );
};

export default App;
