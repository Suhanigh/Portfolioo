import React from 'react';
import { Box, Container, Typography, Chip } from '@mui/material';
import { motion } from 'framer-motion';
import { styled, keyframes } from '@mui/system';

// Scrolling animation keyframe
const scrollLeft = keyframes`
  0% { transform: translateX(100%); }
  100% { transform: translateX(-100%); }
`;

// Styled Components
const SkillCard = styled(motion.div)(({ theme }) => ({
  background: '#ffffff',
  backdropFilter: 'blur(20px)',
  borderRadius: '16px',
  padding: theme.spacing(4),
  border: '1px solid rgba(25, 118, 210, 0.1)',
  boxShadow: '0 8px 32px rgba(25, 118, 210, 0.1)',
  minWidth: '320px',
  margin: '0 16px',
  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
  '&:hover': {
    transform: 'translateY(-12px)',
    boxShadow: '0 20px 60px rgba(25, 118, 210, 0.2)',
    border: '1px solid rgba(25, 118, 210, 0.3)',
  },
}));

const ScrollingContainer = styled(Box)({
  overflow: 'hidden',
  width: '100%',
  position: 'relative',
  '&:before, &:after': {
    content: '""',
    position: 'absolute',
    top: 0,
    width: '100px',
    height: '100%',
    zIndex: 2,
    pointerEvents: 'none',
  },
  '&:before': {
    left: 0,
    background: 'linear-gradient(to right, #f8faff, transparent)',
  },
  '&:after': {
    right: 0,
    background: 'linear-gradient(to left, #f8faff, transparent)',
  },
});

const ScrollingTrack = styled(Box)({
  display: 'flex',
  animation: `${scrollLeft} 30s linear infinite`,
  '&:hover': {
    animationPlayState: 'paused',
  },
});

const SkillsSection: React.FC = () => {
  const skillCategories = [
    {
      title: 'Languages & Tools',
      skills: ['Java', 'C++', 'JavaScript', 'Python', 'SQL', 'Git', 'VS Code'],
      color: '#1976d2',
    },
    {
      title: 'Frameworks & Libraries',
      skills: ['React', 'Node.js', 'Express', 'MongoDB', 'HTML5', 'CSS3', 'Bootstrap'],
      color: '#42a5f5',
    },
    {
      title: 'Machine Learning & Data',
      skills: ['Scikit-Learn', 'TensorFlow', 'Keras', 'Pandas', 'NumPy'],
      color: '#1565c0',
    },
  ];

  // Duplicate the array to create seamless loop
  const duplicatedCategories = [...skillCategories, ...skillCategories];

  return (
    <Box id="skills" sx={{ py: 12, position: 'relative', backgroundColor: '#f8faff' }}>
      <Container maxWidth="lg">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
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
                width: '120px',
                height: '4px',
                background: 'linear-gradient(90deg, #1976d2, #42a5f5)',
                borderRadius: '2px',
              }
            }}
          >
            Skills & Technologies
          </Typography>
        </motion.div>

        <ScrollingContainer>
          <ScrollingTrack>
            {duplicatedCategories.map((category, index) => (
              <SkillCard
                key={`${category.title}-${index}`}
                whileHover={{ scale: 1.05 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <Typography
                  variant="h5"
                  component="h3"
                  sx={{
                    mb: 3,
                    color: category.color,
                    fontWeight: 600,
                    fontFamily: '"Inter", "Roboto", "Helvetica", Arial, sans-serif',
                    textAlign: 'center',
                  }}
                >
                  {category.title}
                </Typography>
                <Box
                  sx={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: 1.5,
                    justifyContent: 'center',
                  }}
                >
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
                      whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                      viewport={{ once: true }}
                      transition={{ 
                        duration: 0.6, 
                        delay: skillIndex * 0.08,
                        type: "spring",
                        stiffness: 200
                      }}
                      whileHover={{ 
                        scale: 1.1, 
                        rotate: 5,
                        transition: { duration: 0.2 }
                      }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Chip
                        label={skill}
                        sx={{
                          backgroundColor: 'rgba(25, 118, 210, 0.08)',
                          color: '#1976d2',
                          border: '1px solid rgba(25, 118, 210, 0.2)',
                          fontWeight: 500,
                          fontSize: '0.9rem',
                          padding: '8px 4px',
                          cursor: 'pointer',
                          '&:hover': {
                            backgroundColor: 'rgba(25, 118, 210, 0.15)',
                            border: '1px solid rgba(25, 118, 210, 0.4)',
                            color: '#1565c0',
                          },
                          transition: 'all 0.3s ease',
                        }}
                      />
                    </motion.div>
                  ))}
                </Box>
              </SkillCard>
            ))}
          </ScrollingTrack>
        </ScrollingContainer>

        {/* Additional animated text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <Typography
            variant="body1"
            sx={{
              textAlign: 'center',
              mt: 6,
              color: '#666666',
              fontFamily: '"Inter", "Roboto", "Helvetica", Arial, sans-serif',
              maxWidth: '600px',
              mx: 'auto',
            }}
          >
            Continuously learning and adapting to new technologies to build innovative solutions 
            that make a difference.
          </Typography>
        </motion.div>
      </Container>
    </Box>
  );
};

export default SkillsSection;
