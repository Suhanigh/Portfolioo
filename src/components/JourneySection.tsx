import React from 'react';
import { Box, Container, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import { styled, keyframes } from '@mui/system';
import { FaGraduationCap, FaCode, FaLaptopCode, FaRocket, FaChartLine, FaUsers } from 'react-icons/fa';

const pulse = keyframes`
  0% {
    box-shadow: 0 0 0 0 rgba(25, 118, 210, 0.4);
  }
  70% {
    box-shadow: 0 0 0 20px rgba(25, 118, 210, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(25, 118, 210, 0);
  }
`;

const TimelineContainer = styled(Box)({
  position: 'relative',
  '&::before': {
    content: '""',
    position: 'absolute',
    left: '50%',
    top: '0',
    bottom: '0',
    width: '4px',
    background: 'linear-gradient(180deg, #1976d2, #42a5f5)',
    transform: 'translateX(-50%)',
    zIndex: 1,
    '@media (max-width: 960px)': {
      left: '30px',
    },
  },
});

const TimelineItem = styled(motion.div)(({ side }: { side: 'left' | 'right' }) => ({
  display: 'flex',
  justifyContent: side === 'left' ? 'flex-end' : 'flex-start',
  alignItems: 'center',
  marginBottom: '80px',
  position: 'relative',
  width: '100%',
  
  '@media (max-width: 960px)': {
    justifyContent: 'flex-start',
    paddingLeft: '80px',
  },
}));

const TimelineCard = styled(motion.div)(({ side }: { side: 'left' | 'right' }) => ({
  maxWidth: '450px',
  width: '100%',
  background: '#ffffff',
  border: '1px solid rgba(25, 118, 210, 0.1)',
  borderRadius: '16px',
  padding: '32px',
  boxShadow: '0 8px 32px rgba(25, 118, 210, 0.1)',
  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
  position: 'relative',
  marginRight: side === 'left' ? '60px' : '0',
  marginLeft: side === 'right' ? '60px' : '0',
  
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: '0 20px 60px rgba(25, 118, 210, 0.2)',
    border: '1px solid rgba(25, 118, 210, 0.3)',
  },
  
  '&::before': {
    content: '""',
    position: 'absolute',
    top: '50%',
    [side === 'left' ? 'right' : 'left']: '-20px',
    transform: 'translateY(-50%)',
    width: 0,
    height: 0,
    borderTop: '15px solid transparent',
    borderBottom: '15px solid transparent',
    [side === 'left' ? 'borderLeft' : 'borderRight']: '20px solid #ffffff',
    zIndex: 2,
  },
  
  '@media (max-width: 960px)': {
    marginRight: '0',
    marginLeft: '0',
    '&::before': {
      left: '-20px',
      right: 'auto',
      borderLeft: '20px solid #ffffff',
      borderRight: 'none',
    },
  },
}));

const TimelineIcon = styled(Box)({
  position: 'absolute',
  left: '50%',
  top: '50%',
  transform: 'translate(-50%, -50%)',
  width: '60px',
  height: '60px',
  borderRadius: '50%',
  background: 'linear-gradient(135deg, #1976d2, #42a5f5)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: '#ffffff',
  fontSize: '1.5rem',
  boxShadow: '0 8px 20px rgba(25, 118, 210, 0.3)',
  zIndex: 3,
  border: '4px solid #ffffff',
  animation: `${pulse} 3s infinite`,
  
  '@media (max-width: 960px)': {
    left: '30px',
    transform: 'translate(-50%, -50%)',
  },
});

const JourneySection: React.FC = () => {
  const journeyItems = [
    {
      id: 1,
      title: 'Academic Foundation',
      subtitle: 'B.Tech (CSE) at Graphic Era University',
      description: 'Started my B.Tech (CSE) at Graphic Era University (2022–2026). Built a strong foundation in computer science, consistently performing well with a CGPA of 8.44.',
      icon: <FaGraduationCap />,
      period: '2022 - 2026',
      side: 'left' as const,
    },
    {
      id: 2,
      title: 'Core Programming & Problem Solving',
      subtitle: 'Competitive Programming Excellence',
      description: 'Gained proficiency in Java, C++, Python, JavaScript, and solved 150+ problems on LeetCode, achieving a max rating of 1976 and Rank 519/31,677 in Weekly Contest 393.',
      icon: <FaCode />,
      period: '2022 - Present',
      side: 'right' as const,
    },
    {
      id: 3,
      title: 'Real-World Applications through Projects',
      subtitle: 'WhatAMess & Knee Revive',
      description: 'WhatAMess (Jan–Apr 2025): Created a full-stack mess management platform with React, Node.js, MongoDB, and Firebase Auth. Added real-time delivery tracking with Google Maps & Socket.IO and a meal recommendation system powered by ML. Knee Revive (May 2025): Engineered a smart wearable for knee motion analysis using ESP32 + MPU6050 sensors, integrated TensorFlow Lite for movement classification, and built a full React + FastAPI system for real-time visualization. Secured 1st Runner-Up at Hack-Wave 2025 (GTBIT, New Delhi) with Knee Revive.',
      icon: <FaLaptopCode />,
      period: 'Jan - May 2025',
      side: 'left' as const,
    },
    {
      id: 4,
      title: 'Industry Exposure',
      subtitle: 'DRDO – DEAL Internship',
      description: 'Internship at DRDO – DEAL (July–Aug 2025): Worked on secure communication systems for defence. Learned to collaborate with senior scientists, contribute to high-impact projects, and document research effectively.',
      icon: <FaRocket />,
      period: 'July - Aug 2025',
      side: 'right' as const,
    },
    {
      id: 5,
      title: 'Data & Intelligence Expansion',
      subtitle: 'Machine Learning Mastery',
      description: 'Strengthened skills in TensorFlow, Keras, Scikit-Learn, Pandas, NumPy for ML-driven solutions in both projects and personal learning.',
      icon: <FaChartLine />,
      period: '2024 - Present',
      side: 'left' as const,
    },
    {
      id: 6,
      title: 'Leadership & Creativity Beyond Tech',
      subtitle: 'Cultural & Artistic Pursuits',
      description: 'Organized the Global Village event, managing operations for a multicultural celebration. Certified Level 2 Odissi dancer, showing balance of technical discipline with artistic expression. Reached Finalist position in Graphethon 2025 out of 800+ teams, showcasing innovation and competitive spirit.',
      icon: <FaUsers />,
      period: '2023 - Present',
      side: 'right' as const,
    },
  ];

  return (
    <Box id="journey" sx={{ py: 12, backgroundColor: '#f8faff' }}>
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
            My Journey
          </Typography>
        </motion.div>

        <TimelineContainer sx={{ mt: 8 }}>
          {journeyItems.map((item, index) => (
            <TimelineItem key={item.id} side={item.side}>
              <motion.div
                initial={{ opacity: 0, x: item.side === 'left' ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                style={{ width: '100%', display: 'flex', justifyContent: item.side === 'left' ? 'flex-end' : 'flex-start' }}
              >
                <TimelineCard 
                  side={item.side}
                  whileHover={{ scale: 1.02, y: -8 }}
                  transition={{ duration: 0.3 }}
                >
                  <Typography
                    variant="overline"
                    sx={{
                      color: '#1976d2',
                      fontWeight: 600,
                      fontSize: '0.8rem',
                      letterSpacing: '1px',
                      fontFamily: '"Inter", "Roboto", "Helvetica", Arial, sans-serif',
                      mb: 1,
                      display: 'block',
                    }}
                  >
                    {item.period}
                  </Typography>
                  
                  <Typography
                    variant="h5"
                    component="h3"
                    sx={{
                      color: '#1a1a1a',
                      fontWeight: 600,
                      mb: 1,
                      fontFamily: '"Inter", "Roboto", "Helvetica", Arial, sans-serif',
                    }}
                  >
                    {item.title}
                  </Typography>
                  
                  <Typography
                    variant="subtitle1"
                    sx={{
                      color: '#1976d2',
                      fontWeight: 500,
                      mb: 2,
                      fontFamily: '"Inter", "Roboto", "Helvetica", Arial, sans-serif',
                    }}
                  >
                    {item.subtitle}
                  </Typography>
                  
                  <Typography
                    variant="body2"
                    sx={{
                      color: '#666666',
                      lineHeight: 1.6,
                      fontFamily: '"Inter", "Roboto", "Helvetica", Arial, sans-serif',
                    }}
                  >
                    {item.description}
                  </Typography>
                </TimelineCard>
              </motion.div>
              
              <TimelineIcon>
                {item.icon}
              </TimelineIcon>
            </TimelineItem>
          ))}
        </TimelineContainer>
      </Container>
    </Box>
  );
};

export default JourneySection;
