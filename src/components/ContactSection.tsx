import React, { useState } from 'react';
import { Box, Container, Typography, Grid, TextField, Button, Card, CardContent, IconButton, Paper } from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import { styled } from '@mui/system';
import { FaEnvelope, FaLinkedin, FaGithub, FaPhone } from 'react-icons/fa';

const ContactCard = styled(Paper)(({ theme }) => ({
  background: '#ffffff',
  backdropFilter: 'blur(20px)',
  borderRadius: '16px',
  padding: theme.spacing(4),
  border: '1px solid rgba(25, 118, 210, 0.1)',
  boxShadow: '0 8px 32px rgba(25, 118, 210, 0.1)',
  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
  '&:hover': {
    boxShadow: '0 20px 60px rgba(25, 118, 210, 0.15)',
    border: '1px solid rgba(25, 118, 210, 0.3)',
    transform: 'translateY(-4px)',
  },
}));

const StyledTextField = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    backgroundColor: 'rgba(248, 250, 255, 0.8)',
    color: '#1a1a1a',
    borderRadius: '12px',
    '& fieldset': {
      borderColor: 'rgba(25, 118, 210, 0.2)',
    },
    '&:hover fieldset': {
      borderColor: 'rgba(25, 118, 210, 0.4)',
    },
    '&.Mui-focused fieldset': {
      borderColor: '#1976d2',
    },
  },
  '& .MuiInputLabel-root': {
    color: '#666666',
    '&.Mui-focused': {
      color: '#1976d2',
    },
  },
  '& .MuiOutlinedInput-input': {
    color: '#1a1a1a',
    fontFamily: '"Inter", "Roboto", "Helvetica", Arial, sans-serif',
  },
}));

const SendButton = styled(Button)(({ theme }) => ({
  backgroundColor: '#1976d2',
  color: '#FFFFFF',
  padding: '14px 40px',
  borderRadius: '12px',
  fontWeight: 600,
  fontSize: '1rem',
  fontFamily: '"Inter", "Roboto", "Helvetica", Arial, sans-serif',
  textTransform: 'none',
  letterSpacing: '0.5px',
  border: 'none',
  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
  '&:hover': {
    backgroundColor: '#1565c0',
    transform: 'translateY(-4px)',
    boxShadow: '0 12px 30px rgba(25, 118, 210, 0.3)',
  },
}));

const ContactInfo = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  marginBottom: theme.spacing(2),
  padding: theme.spacing(2.5),
  backgroundColor: 'rgba(248, 250, 255, 0.6)',
  borderRadius: '12px',
  border: '1px solid rgba(25, 118, 210, 0.1)',
  transition: 'all 0.3s ease',
  '&:hover': {
    border: '1px solid rgba(25, 118, 210, 0.3)',
    transform: 'translateX(8px)',
    backgroundColor: 'rgba(248, 250, 255, 0.8)',
  },
}));

const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create email content
    const subject = encodeURIComponent(`Portfolio Contact: ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Phone: ${formData.phone}\n\n` +
      `Message:\n${formData.message}`
    );
    
    // Open default email client with pre-filled content
    const mailtoLink = `mailto:suhanighansyala21@gmail.com?subject=${subject}&body=${body}`;
    window.location.href = mailtoLink;
    
    // Reset form after submission
    setFormData({
      name: '',
      email: '',
      phone: '',
      message: '',
    });
  };

  return (
    <Box id="contact" sx={{ py: 12, position: 'relative', backgroundColor: '#ffffff' }}>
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
            Get In Touch
          </Typography>
        </motion.div>

        <Grid container spacing={4}>
          {/* Contact Information */}
          <Grid item xs={12} md={5}>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <ContactCard>
                <Typography
                  variant="h4"
                  component="h3"
                  sx={{
                    mb: 4,
                    color: '#1976d2',
                    fontWeight: 600,
                    fontFamily: '"Inter", "Roboto", "Helvetica", Arial, sans-serif',
                  }}
                >
                  Suhani Ghansyala
                </Typography>
                
                <Typography
                  variant="body1"
                  sx={{
                    mb: 4,
                    color: '#666666',
                    lineHeight: 1.6,
                    fontFamily: '"Inter", "Roboto", "Helvetica", Arial, sans-serif',
                  }}
                >
                  If you have any questions, concerns, want to make an appointment or just want to say hi, 
                  please feel free to contact me via email or the form below:
                </Typography>

                {[
                  { icon: FaEnvelope, label: 'Email', value: 'suhanighansyala21@gmail.com', href: 'mailto:suhanighansyala21@gmail.com' },
                  { icon: FaLinkedin, label: 'LinkedIn', value: 'Connect with me', href: 'https://www.linkedin.com/in/suhani-ghansyala-8b5514259/' },
                  { icon: FaGithub, label: 'GitHub', value: 'View my projects', href: 'https://github.com/Suhanigh' }
                ].map((contact, index) => (
                  <motion.div
                    key={contact.label}
                    initial={{ opacity: 0, x: -30, scale: 0.9 }}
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
                      x: 8,
                      transition: { duration: 0.2 }
                    }}
                  >
                    <ContactInfo>
                      <contact.icon style={{ color: '#1976d2', marginRight: '16px', fontSize: '1.2rem' }} />
                      <Box>
                        <Typography
                          variant="body2"
                          sx={{ color: '#666666', fontFamily: '"Inter", "Roboto", "Helvetica", Arial, sans-serif' }}
                        >
                          {contact.label}
                        </Typography>
                        <Typography
                          variant="body1"
                          component="a"
                          href={contact.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          sx={{
                            color: '#1a1a1a',
                            textDecoration: 'none',
                            fontFamily: '"Inter", "Roboto", "Helvetica", Arial, sans-serif',
                            '&:hover': { color: '#1976d2' },
                          }}
                        >
                          {contact.value}
                        </Typography>
                      </Box>
                    </ContactInfo>
                  </motion.div>
                ))}
              </ContactCard>
            </motion.div>
          </Grid>

          {/* Contact Form */}
          <Grid item xs={12} md={7}>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <ContactCard>
                <form onSubmit={handleSubmit}>
                  <Grid container spacing={3}>
                    {[
                      { name: 'name', label: 'Your name*', type: 'text' },
                      { name: 'email', label: 'Your email*', type: 'email' },
                      { name: 'phone', label: 'Phone number*', type: 'text' },
                      { name: 'message', label: 'Your message*', type: 'textarea' }
                    ].map((field, index) => (
                      <Grid item xs={12} key={field.name}>
                        <motion.div
                          initial={{ opacity: 0, y: 20, scale: 0.95 }}
                          whileInView={{ opacity: 1, y: 0, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ 
                            duration: 0.5, 
                            delay: index * 0.1,
                            type: "spring",
                            stiffness: 100
                          }}
                          whileHover={{ scale: 1.02 }}
                          whileFocus={{ scale: 1.02 }}
                        >
                          <StyledTextField
                            fullWidth
                            label={field.label}
                            name={field.name}
                            type={field.type === 'textarea' ? 'text' : field.type}
                            multiline={field.type === 'textarea'}
                            rows={field.type === 'textarea' ? 4 : undefined}
                            value={formData[field.name as keyof typeof formData]}
                            onChange={handleChange}
                            required
                            variant="outlined"
                          />
                        </motion.div>
                      </Grid>
                    ))}
                    <Grid item xs={12}>
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <SendButton
                          type="submit"
                          variant="contained"
                          size="large"
                        >
                          Send Message
                        </SendButton>
                      </motion.div>
                    </Grid>
                  </Grid>
                </form>
              </ContactCard>
            </motion.div>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default ContactSection;
