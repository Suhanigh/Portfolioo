import React from 'react';
import { Box, Container, Typography, useMediaQuery, useTheme } from '@mui/material';
import { motion } from 'framer-motion';
import { styled, keyframes } from '@mui/system';
import { VerticalTimeline, VerticalTimelineElement } from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';
import { FaBriefcase, FaRobot } from 'react-icons/fa';

// Animation keyframes
const pulse = keyframes`
  0% { box-shadow: 0 0 0 0 rgba(25, 118, 210, 0.6); }
  70% { box-shadow: 0 0 0 15px rgba(25, 118, 210, 0); }
  100% { box-shadow: 0 0 0 0 rgba(25, 118, 210, 0); }
`;

const ExperienceSection: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const experienceElements = [
    {
      id: 1,
      title: 'Research Intern',
      subtitle: 'Defence Electronics Application Laboratory (DEAL) – DRDO',
      date: 'July 2025 – Aug 2025',
      location: 'Dehradun, India',
      content: [
        'Contributed to the development of secure communication systems for defence applications under the supervision of senior scientists.',
        'Developed a real-time voice cloning system using advanced machine learning techniques.',
        'Documented research findings and presented technical reports to the team, improving clarity and knowledge transfer.'
      ],
      icon: <FaBriefcase />,
    },
  ];

  return (
    <Box id="experience" sx={{ py: 12, position: 'relative', backgroundColor: '#f8faff' }}>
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
                width: '100px',
                height: '4px',
                background: 'linear-gradient(90deg, #1976d2, #42a5f5)',
                borderRadius: '2px',
              }
            }}
          >
            Professional Experience
          </Typography>
        </motion.div>

        <Box sx={{ position: 'relative', zIndex: 2 }}>
          <VerticalTimeline
            lineColor="#1976d2"
            layout={isMobile ? '1-column' : '2-columns'}
          >
            {experienceElements.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: item.id * 0.2 }}
              >
                <VerticalTimelineElement
                  contentStyle={{
                    background: '#ffffff',
                    color: '#1a1a1a',
                    border: '1px solid rgba(25, 118, 210, 0.2)',
                    boxShadow: '0 12px 40px rgba(25, 118, 210, 0.15)',
                    borderRadius: '16px',
                    backdropFilter: 'blur(20px)',
                  }}
                  contentArrowStyle={{
                    borderRight: '7px solid #1976d2',
                  }}
                  date={item.date}
                  dateClassName="timeline-date"
                  iconStyle={{
                    background: 'linear-gradient(135deg, #1976d2, #42a5f5)',
                    color: '#fff',
                    boxShadow: '0 0 0 4px rgba(25, 118, 210, 0.2)',
                    animation: `${pulse} 3s infinite`,
                  }}
                  icon={item.icon}
                >
                  <h3 className="vertical-timeline-element-title" style={{ 
                    color: '#1a1a1a',
                    fontFamily: '"Inter", "Roboto", "Helvetica", Arial, sans-serif',
                    fontWeight: 600,
                    marginBottom: '8px'
                  }}>
                    {item.title}
                  </h3>
                  <h4 className="vertical-timeline-element-subtitle" style={{ 
                    color: '#1976d2',
                    fontFamily: '"Inter", "Roboto", "Helvetica", Arial, sans-serif',
                    fontWeight: 500,
                    marginBottom: '4px'
                  }}>
                    {item.subtitle}
                  </h4>
                  <p style={{ 
                    marginTop: '4px', 
                    color: '#666666',
                    fontFamily: '"Inter", "Roboto", "Helvetica", Arial, sans-serif',
                    fontSize: '0.9rem',
                    fontStyle: 'italic'
                  }}>
                    {item.location}
                  </p>
                  <Box sx={{ mt: 2 }}>
                    {item.content.map((point, index) => (
                      <Typography
                        key={index}
                        variant="body2"
                        sx={{
                          color: '#4a4a4a',
                          fontFamily: '"Inter", "Roboto", "Helvetica", Arial, sans-serif',
                          mb: 1,
                          lineHeight: 1.6,
                          '&:before': {
                            content: '"•"',
                            color: '#1976d2',
                            fontWeight: 'bold',
                            marginRight: '8px',
                          },
                        }}
                      >
                        {point}
                      </Typography>
                    ))}
                  </Box>
                </VerticalTimelineElement>
              </motion.div>
            ))}
          </VerticalTimeline>
        </Box>

        {/* Additional section for future experiences */}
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
            Passionate about contributing to cutting-edge technology and research that makes a meaningful impact 
            in defence and AI applications.
          </Typography>
        </motion.div>
      </Container>
    </Box>
  );
};

export default ExperienceSection;
