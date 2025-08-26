import React from 'react';
import { Box, Container, Typography, Grid, Card, CardContent, useTheme, useMediaQuery } from '@mui/material';
import { motion } from 'framer-motion';
import { styled, keyframes } from '@mui/system';
import { VerticalTimeline, VerticalTimelineElement } from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';
import { FaGraduationCap, FaLaptopCode, FaRobot } from 'react-icons/fa';

// Animation keyframes
const float = keyframes`
  0% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
  100% { transform: translateY(0px); }
`;

const pulse = keyframes`
  0% { box-shadow: 0 0 0 0 rgba(229, 9, 20, 0.7); }
  70% { box-shadow: 0 0 0 15px rgba(229, 9, 20, 0); }
  100% { box-shadow: 0 0 0 0 rgba(229, 9, 20, 0); }
`;

// Styled Components
const GlowCard = styled(Box)(({ theme }) => ({
  background: 'rgba(20, 20, 20, 0.9)',
  backdropFilter: 'blur(10px)',
  borderRadius: '8px',
  padding: theme.spacing(4),
  position: 'relative',
  overflow: 'hidden',
  border: '1px solid rgba(229, 9, 20, 0.3)',
  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.5)',
  '&:hover': {
    transform: 'translateY(-5px)',
    boxShadow: '0 12px 40px rgba(229, 9, 20, 0.4)',
  },
  transition: 'all 0.3s ease',
}));

const AnimatedOrb = styled('div')({
  position: 'absolute',
  borderRadius: '50%',
  background: 'radial-gradient(circle, rgba(229,9,20,0.3) 0%, rgba(178,7,16,0.2) 70%, rgba(0,0,0,0) 100%)',
  filter: 'blur(15px)',
  zIndex: -1,
  animation: `${float} 8s ease-in-out infinite`,
});

const AboutSection: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const timelineElements = [
    {
      id: 1,
      title: 'Computer Science Engineering',
      subtitle: 'Vellore Institute of Technology',
      date: '2021 - 2025',
      icon: <FaGraduationCap />,
      content: 'Specializing in Artificial Intelligence and Machine Learning. Coursework includes Data Structures, Algorithms, and Web Development.',
    },
    {
      id: 2,
      title: 'Full-Stack Development',
      subtitle: 'Self-Taught & Bootcamps',
      date: '2020 - Present',
      icon: <FaLaptopCode />,
      content: 'Developed multiple full-stack applications using React, Node.js, and MongoDB. Focus on creating responsive and performant web applications.',
    },
    {
      id: 3,
      title: 'AI/ML Enthusiast',
      subtitle: 'Personal Projects & Research',
      date: '2022 - Present',
      icon: <FaRobot />,
      content: 'Exploring the latest in machine learning and artificial intelligence. Working on projects involving computer vision, NLP, and deep learning.',
    },
  ];

  return (
    <Box id="about" sx={{ py: 10, position: 'relative', overflow: 'hidden', backgroundColor: '#f8faff' }}>
      {/* Blue Background Elements */}
      <Box
        sx={{
          position: 'absolute',
          width: '400px',
          height: '400px',
          top: '-150px',
          right: '-150px',
          background: 'radial-gradient(circle, rgba(25,118,210,0.15) 0%, rgba(66,165,245,0.08) 50%, transparent 100%)',
          borderRadius: '50%',
          filter: 'blur(40px)',
          animation: `${float} 8s ease-in-out infinite`,
          animationDelay: '1s',
        }}
      />
      
      <Box
        sx={{
          position: 'absolute',
          width: '600px',
          height: '300px',
          bottom: '-100px',
          left: '-200px',
          background: 'linear-gradient(135deg, rgba(25,118,210,0.1) 0%, rgba(66,165,245,0.05) 100%)',
          borderRadius: '50%',
          filter: 'blur(60px)',
          animation: `${float} 12s ease-in-out infinite`,
          animationDelay: '2s',
        }}
      />

      {/* Floating Blue Particles */}
      {[...Array(6)].map((_, i) => (
        <Box
          key={i}
          sx={{
            position: 'absolute',
            width: `${20 + i * 10}px`,
            height: `${20 + i * 10}px`,
            background: `rgba(25,118,210,${0.1 - i * 0.01})`,
            borderRadius: '50%',
            top: `${20 + i * 15}%`,
            left: `${10 + i * 15}%`,
            animation: `${float} ${6 + i * 2}s ease-in-out infinite`,
            animationDelay: `${i * 0.5}s`,
          }}
        />
      ))}

      <Container maxWidth="lg" sx={{ py: 10 }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <Typography 
            variant="h2" 
            component="h2" 
            sx={{ 
              textAlign: 'center', 
              mb: 8, 
              color: '#1a1a1a',
              fontWeight: 700,
              fontFamily: '"Inter", "Roboto", "Helvetica", Arial, sans-serif',
              position: 'relative',
              '&::after': {
                content: '""',
                position: 'absolute',
                bottom: '-16px',
                left: '50%',
                transform: 'translateX(-50%)',
                width: '80px',
                height: '4px',
                background: 'linear-gradient(90deg, #1976d2, #42a5f5)',
                borderRadius: '2px',
              }
            }}
          >
            About Me
          </Typography>
        </motion.div>

        <Grid container spacing={4} sx={{ mb: 8 }}>
          {/* Main About Card */}
          <Grid item xs={12} md={8}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <Card 
                sx={{ 
                  background: '#ffffff',
                  border: '1px solid rgba(25, 118, 210, 0.1)',
                  borderRadius: '16px',
                  boxShadow: '0 8px 32px rgba(25, 118, 210, 0.08)',
                  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                  '&:hover': {
                    border: '1px solid rgba(25, 118, 210, 0.3)',
                    transform: 'translateY(-8px)',
                    boxShadow: '0 20px 40px rgba(25, 118, 210, 0.15)',
                  }
                }}
              >
                <CardContent sx={{ p: 4 }}>
                  {/* Simple Header */}
                  <Typography 
                    variant="h4" 
                    component="h3" 
                    sx={{ 
                      color: '#1a1a1a', 
                      fontWeight: 600,
                      fontFamily: '"Inter", "Roboto", "Helvetica", Arial, sans-serif',
                      mb: 3
                    }}
                  >
                    About Me
                  </Typography>

                  {/* Main Content */}
                  <Typography 
                    variant="body1" 
                    sx={{ 
                      lineHeight: 1.8, 
                      color: '#4a4a4a', 
                      fontSize: '1.1rem',
                      fontFamily: '"Inter", "Roboto", "Helvetica", Arial, sans-serif',
                    }}
                  >
                    I'm a passionate Computer Science student focused on full-stack development and artificial intelligence. 
                    Currently pursuing my degree while working on innovative projects that bridge theoretical knowledge 
                    and practical applications.
                    <br /><br />
                    I enjoy solving complex problems and creating user-centric solutions. When not coding, I explore 
                    new technologies and contribute to open-source projects.
                  </Typography>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>

          {/* Stats/Highlights Card */}
          <Grid item xs={12} md={4}>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Card 
                sx={{ 
                  background: '#ffffff',
                  border: '1px solid rgba(25, 118, 210, 0.1)',
                  borderRadius: '16px',
                  height: '100%',
                  boxShadow: '0 8px 32px rgba(25, 118, 210, 0.08)',
                  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                  '&:hover': {
                    border: '1px solid rgba(25, 118, 210, 0.3)',
                    transform: 'translateY(-8px)',
                    boxShadow: '0 20px 40px rgba(25, 118, 210, 0.15)',
                  }
                }}
              >
                <CardContent sx={{ p: 4 }}>
                  <Typography 
                    variant="h6" 
                    sx={{ 
                      color: '#1a1a1a', 
                      fontWeight: 600, 
                      mb: 3,
                      fontFamily: '"Inter", "Roboto", "Helvetica", Arial, sans-serif',
                    }}
                  >
                    Quick Facts
                  </Typography>

                  {/* Simplified Fact Items */}
                  {[
                    { label: 'Education', value: 'Computer Science' },
                    { label: 'Focus', value: 'Full-Stack & AI' },
                    { label: 'Achievement', value: 'Hack-Wave Runner-Up' },
                    { label: 'Passion', value: 'Problem Solving' }
                  ].map((fact, index) => (
                    <motion.div
                      key={fact.label}
                      initial={{ opacity: 0, x: -20, scale: 0.9 }}
                      whileInView={{ opacity: 1, x: 0, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ 
                        duration: 0.5, 
                        delay: 0.2 + index * 0.1,
                        type: "spring",
                        stiffness: 100
                      }}
                      whileHover={{ 
                        scale: 1.02,
                        x: 5,
                        transition: { duration: 0.2 }
                      }}
                    >
                      <Box 
                        sx={{ 
                          display: 'flex', 
                          justifyContent: 'space-between',
                          alignItems: 'center', 
                          mb: 2,
                          pb: 2,
                          borderBottom: index < 3 ? '1px solid rgba(25, 118, 210, 0.1)' : 'none',
                        }}
                      >
                        <Typography 
                          variant="body2" 
                          sx={{ 
                            color: '#666666', 
                            fontSize: '0.9rem',
                            fontFamily: '"Inter", "Roboto", "Helvetica", Arial, sans-serif',
                          }}
                        >
                          {fact.label}
                        </Typography>
                        <Typography 
                          variant="body1" 
                          sx={{ 
                            color: '#1a1a1a', 
                            fontWeight: 500,
                            fontSize: '0.9rem',
                            fontFamily: '"Inter", "Roboto", "Helvetica", Arial, sans-serif',
                          }}
                        >
                          {fact.value}
                        </Typography>
                      </Box>
                    </motion.div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          </Grid>
        </Grid>

      </Container>
    </Box>
  );
};

export default AboutSection;
