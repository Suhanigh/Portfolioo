import React from 'react';
import { Box, Container, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import CarouselRow, { CarouselItem } from './CarouselRow.tsx';

const ProjectsSection: React.FC = () => {
  const kneeRevive: CarouselItem = {
    id: 'knee-revive',
    title: 'Knee Revive — Smart Knee Motion Monitoring',
    subtitle: 'Hack-Wave 2025 Runner-Up (GTBIT, New Delhi)',
    tags: ['React', 'FastAPI', 'ESP32', 'MPU6050', 'Realtime'],
    image: '/Kneerevive.jpeg',
    href: '#',
  };

  const whatAMess: CarouselItem = {
    id: 'whatamess',
    title: 'WhatAMess — Smart Mess Management Platform',
    subtitle: 'Full-Stack (Node.js, Express, MongoDB, React.js)',
    tags: ['Firebase Auth', 'Socket.io', 'Google Maps API', 'ML Recommender'],
    image: '/WhatAMess 2.png',
    href: '#',
  };

  const lexVi: CarouselItem = {
    id: 'lexvi',
    title: 'LexVi — Interactive Lexical Analysis & DFA Simulator',
    subtitle: 'Educational Desktop Application for Compiler Design',
    tags: ['Python', 'Tkinter', 'DFA Simulation', 'Lexical Analysis', 'Education'],
    image: '/LexVi.png',
    href: '#',
  };

  const fileForge: CarouselItem = {
    id: 'fileforge',
    title: 'FileForge — Advanced File Management Suite',
    subtitle: 'Desktop Application with AI-Powered Organization',
    tags: ['Python', 'PySide6', 'File Management', 'Encryption', 'Cloud Integration'],
    image: '/FileForge.png',
    href: '#',
  };

  const rows = [
    { title: 'AI & Realtime', items: [whatAMess, kneeRevive] },
    { title: 'Desktop Applications', items: [lexVi, fileForge] },
  ];

  return (
    <Box id="projects" sx={{ py: 12, position: 'relative', backgroundColor: '#ffffff', overflow: 'hidden' }}>
      {/* Blue Background Effects */}
      <Box
        sx={{
          position: 'absolute',
          width: '500px',
          height: '500px',
          top: '10%',
          right: '-200px',
          background: 'radial-gradient(circle, rgba(25,118,210,0.08) 0%, rgba(66,165,245,0.04) 50%, transparent 100%)',
          borderRadius: '50%',
          filter: 'blur(80px)',
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          width: '400px',
          height: '400px',
          bottom: '20%',
          left: '-150px',
          background: 'linear-gradient(135deg, rgba(25,118,210,0.06) 0%, rgba(66,165,245,0.03) 100%)',
          borderRadius: '50%',
          filter: 'blur(60px)',
        }}
      />
      
      <Container maxWidth="lg">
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
              mb: 2, 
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
            Featured Projects
          </Typography>
          <Typography 
            variant="body1" 
            sx={{ 
              textAlign: 'center', 
              mb: 8, 
              color: '#666666',
              maxWidth: '600px',
              mx: 'auto',
              fontSize: '1.1rem',
              lineHeight: 1.6,
              fontFamily: '"Inter", "Roboto", "Helvetica", Arial, sans-serif',
            }}
          >
            A showcase of innovative solutions combining cutting-edge technology with practical applications
          </Typography>
        </motion.div>

        {rows.map((r, index) => (
          <motion.div
            key={r.title}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
          >
            <CarouselRow title={r.title} items={r.items} />
          </motion.div>
        ))}
      </Container>
    </Box>
  );
};

export default ProjectsSection;
