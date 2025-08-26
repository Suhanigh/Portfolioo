import React, { useRef, useState } from 'react';
import { Box, Typography, Card, CardContent, Chip, IconButton, CardActionArea } from '@mui/material';
import { styled } from '@mui/system';
import { motion } from 'framer-motion';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import ProjectModal from './ProjectModal.tsx';

export type CarouselItem = {
  id: string;
  title: string;
  subtitle?: string;
  image?: string; // url
  href?: string;
  tags?: string[];
};

const scrollAmount = 900;

const CarouselRow: React.FC<{ title: string; items: CarouselItem[] }> = ({ title, items }) => {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<string>('');

  const handleProjectClick = (projectId: string) => {
    if (projectId === 'lexvi' || projectId === 'fileforge') {
      setSelectedProject(projectId);
      setModalOpen(true);
    }
  };

  const scrollLeft = () => {
    scrollerRef.current?.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
  };
  const scrollRight = () => {
    scrollerRef.current?.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  };

  return (
    <Box sx={{ position: 'relative', mb: 4 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3, gap: 2 }}>
        <Box
          sx={{
            width: '6px',
            height: '40px',
            background: 'linear-gradient(180deg, #1976d2, #42a5f5)',
            borderRadius: '3px',
          }}
        />
        <Typography 
          variant="h5" 
          sx={{ 
            fontFamily: '"Inter", "Roboto", "Helvetica", Arial, sans-serif', 
            color: '#1a1a1a', 
            fontWeight: 600 
          }}
        >
          {title}
        </Typography>
      </Box>

      {/* Arrows */}
      <IconButton onClick={scrollLeft} sx={{
        position: 'absolute', top: '45%', left: -6, zIndex: 3, color: '#1976d2',
        background: 'rgba(255,255,255,0.9)', '&:hover': { background: 'rgba(25,118,210,0.1)' }, display: { xs: 'none', sm: 'flex' },
        boxShadow: '0 4px 12px rgba(25,118,210,0.2)'
      }}>
        <ArrowBackIosIcon />
      </IconButton>
      <IconButton onClick={scrollRight} sx={{
        position: 'absolute', top: '45%', right: -6, zIndex: 3, color: '#1976d2',
        background: 'rgba(255,255,255,0.9)', '&:hover': { background: 'rgba(25,118,210,0.1)' }, display: { xs: 'none', sm: 'flex' },
        boxShadow: '0 4px 12px rgba(25,118,210,0.2)'
      }}>
        <ArrowForwardIosIcon />
      </IconButton>

      {/* Scroller */}
      <Box
        ref={scrollerRef}
        sx={{
          display: 'grid',
          gridAutoFlow: 'column',
          gridAutoColumns: { xs: '70%', sm: '40%', md: '25%', lg: '18%' },
          gap: 2,
          overflowX: 'auto',
          scrollSnapType: 'x mandatory',
          pb: 1,
          px: 1,
          '&::-webkit-scrollbar': { height: 8 },
          '&::-webkit-scrollbar-thumb': {
            background: '#1976d2',
            borderRadius: 4,
          },
        }}
      >
        {items.map((it, index) => (
          <motion.div
            key={it.id}
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ 
              duration: 0.6, 
              delay: index * 0.1,
              ease: "easeOut"
            }}
            whileHover={{ 
              y: -12, 
              scale: 1.03,
              transition: { duration: 0.3 }
            }}
            style={{ scrollSnapAlign: 'start' }}
          >
            <Card
              sx={{
                background: '#ffffff',
                border: '1px solid rgba(25,118,210,0.1)',
                borderRadius: 3,
                boxShadow: '0 4px 20px rgba(25,118,210,0.08)',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                '&:hover': { 
                  boxShadow: '0 20px 40px rgba(25,118,210,0.2)',
                  border: '1px solid rgba(25,118,210,0.3)'
                },
              }}
            >
            <CardActionArea 
              onClick={() => handleProjectClick(it.id)}
              sx={{ cursor: 'pointer' }}
            >
              <Box sx={{
                height: 180,
                position: 'relative',
                overflow: 'hidden',
                background: !it.image ? 'linear-gradient(135deg, #1976d2, #42a5f5)' : 'transparent',
              }}>
                {it.image && (
                  <img
                    src={it.image}
                    alt={it.title}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      display: 'block',
                    }}
                    onError={(e) => {
                      console.error('Image failed to load:', it.image);
                      e.currentTarget.style.display = 'none';
                      e.currentTarget.parentElement!.style.background = 'linear-gradient(135deg, #1976d2, #42a5f5)';
                    }}
                  />
                )}
              </Box>
              <CardContent>
                <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>{it.title}</Typography>
                {it.subtitle && (
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>{it.subtitle}</Typography>
                )}
                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                  {it.tags?.slice(0, 3).map((t) => (
                    <Chip key={t} label={t} size="small" color="primary" variant="outlined" />
                  ))}
                </Box>
              </CardContent>
            </CardActionArea>
          </Card>
          </motion.div>
        ))}
      </Box>
      
      <ProjectModal 
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        projectId={selectedProject}
      />
    </Box>
  );
};

export default CarouselRow;
