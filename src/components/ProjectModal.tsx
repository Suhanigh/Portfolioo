import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  Chip,
  IconButton,
  Divider,
} from '@mui/material';
import { styled } from '@mui/system';
import CloseIcon from '@mui/icons-material/Close';

const StyledDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialog-paper': {
    backgroundColor: 'rgba(20, 20, 20, 0.95)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(229, 9, 20, 0.3)',
    borderRadius: '12px',
    maxWidth: '800px',
    width: '90%',
    maxHeight: '80vh',
  },
}));

const StyledDialogTitle = styled(DialogTitle)(({ theme }) => ({
  backgroundColor: 'rgba(229, 9, 20, 0.1)',
  color: '#FFFFFF',
  fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
  fontWeight: 700,
  borderBottom: '1px solid rgba(229, 9, 20, 0.3)',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: theme.spacing(2, 3),
}));

const StyledDialogContent = styled(DialogContent)(({ theme }) => ({
  backgroundColor: 'rgba(0, 0, 0, 0.8)',
  color: '#FFFFFF',
  fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
  padding: theme.spacing(3),
}));

const TagChip = styled(Chip)(({ theme }) => ({
  backgroundColor: 'rgba(229, 9, 20, 0.2)',
  color: '#FFFFFF',
  border: '1px solid rgba(229, 9, 20, 0.4)',
  margin: theme.spacing(0.5),
  fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
  fontSize: '0.75rem',
}));

interface ProjectModalProps {
  open: boolean;
  onClose: () => void;
  projectId: string;
}

const projectData = {
  'lexvi': {
    title: 'LexVi — Interactive Lexical Analysis & DFA Simulator',
    subtitle: 'Educational Desktop Application for Compiler Design',
    tags: ['Python', 'Tkinter', 'DFA Simulation', 'Lexical Analysis', 'Education', 'GUI', 'Real-time Visualization'],
    abstract: `LexVi is a Python-based desktop application developed to offer a dynamic and interactive learning experience in the domain of compiler design, specifically focusing on lexical analysis and deterministic finite automata (DFA). The primary goal of LexVi is to bridge the gap between theoretical concepts and practical understanding for computer science students and educators.

The application features a built-in code editor with real-time syntax highlighting, support for multiple programming languages, and user-friendly editing enhancements like auto-complete and bracket matching. It integrates a custom lexer that tokenizes user input and visually maps the flow of tokens through a corresponding animated DFA simulator. This simulator illustrates state transitions and accept/reject states in real-time, offering an intuitive visualization of how lexical analysis works under the hood.

LexVi emphasizes educational usability through its accessible interface, with support for high contrast modes, keyboard navigation, and persistent user settings. The platform is fully built using Tkinter and standard Python libraries, ensuring ease of deployment without external dependencies.

By transforming abstract topics such as regular expressions, token patterns, and finite automata into interactive visual modules, LexVi enhances engagement and retention. The project also encourages experimentation and customization, allowing users to define their own DFA transitions and explore language-specific tokenization logic.`,
    architecture: `LexVi follows a modular Python-based desktop application design with clear separation of concerns between its three core modules: Lexer Engine, DFA Visualization, and User Interface.

The Lexer Engine performs lexical analysis on the input code using rule-based tokenization. It processes the user's code input in real time and outputs a sequence of tokens along with their types, line numbers, and positions. Token data is passed internally to the DFA module.

The DFA Visualization Module dynamically renders the DFA on a Tkinter Canvas widget, animating the traversal of each token through the finite state machine. The animation reflects the transition states based on the type and content of each token, promoting visual learning and engagement.

The User Interface, built using Tkinter and ttk, provides a clean and interactive environment featuring a code editor, output display, visual canvas, and theme customization options. The layout adheres to modern GUI standards, incorporating custom styles, fonts, and color schemes.

Inter-component communication is achieved through method-level function calls and shared object references, ensuring tight integration and smooth real-time updates. The entire system is built using object-oriented principles, making it easily extensible for future features like NFA simulation or grammar parsing.`,
    technologies: ['Tkinter & ttk for GUI components', 'CSV for structured token logging', 'Standard Python libraries (os, sys, io)', 'Object-oriented design patterns', 'Real-time animation rendering'],
  },
  'fileforge': {
    title: 'FileForge — Advanced File Management Suite',
    subtitle: 'Desktop Application with AI-Powered Organization',
    tags: ['Python', 'PySide6', 'File Management', 'Encryption', 'Cloud Integration', 'AI', 'Data Visualization', 'Security'],
    abstract: `FileForge is a desktop application built with Python and the PySide6 framework, designed to offer users a comprehensive suite of tools for digital file management. The project's main goal is to enhance the user's ability to organize, secure, and interact with their files more effectively than standard file explorers.

The application provides core file operations such as copying, moving, deleting, and renaming. Beyond these basics, FileForge integrates advanced features including robust file searching, quick previews, data encryption and decryption, and file compression and decompression.

FileForge also incorporates intelligent utilities to streamline file organization. These include a duplicate file finder, smart organization suggestions, file recommendations based on usage patterns, and a content classifier. Visualizations like disk usage charts, file timelines, and calendar heatmaps offer users deeper insights into their data. Planned features also include integration with cloud storage services, starting with Google Drive.

By combining essential file management functions with intelligent organizational aids and security features, FileForge aims to provide users with a powerful and user-friendly tool for maintaining a well-structured and secure digital workspace.`,
    architecture: `FileForge employs a desktop application architecture centered around a main graphical user interface built with the PySide6 framework. The system follows a modular design, where distinct functionalities like file operations, search, duplicate finding, smart organization, and cloud integration are encapsulated in separate Python modules.

The application uses a Model-View-Controller (MVC)-like pattern, particularly evident in the use of QFileSystemModel for displaying the local file system in QTreeView and QListView. Background and potentially time-consuming tasks, such as file operations, encryption/decryption, compression/decompression, and cloud interactions, are handled using threading (QThread, WorkerThread, FileOperationThread) to ensure the main UI remains responsive.

Communication within the application primarily relies on PySide6's Signal and Slot mechanism, allowing different UI components and background threads to communicate asynchronously. External communication protocols include standard file system operations for local files and HTTP/HTTPS for interacting with external services, specifically the Google Drive API, using the google-api-python-client and google-auth-oauthlib libraries for authentication and data exchange.`,
    technologies: ['PySide6 for modern GUI framework', 'Cryptography for security features', 'Google Drive API integration', 'Psutil for system information', 'Pandas & NumPy for data analysis', 'Scikit-learn for ML features', 'Threading for responsive UI'],
  },
};

const ProjectModal: React.FC<ProjectModalProps> = ({ open, onClose, projectId }) => {
  const project = projectData[projectId as keyof typeof projectData];

  if (!project) return null;

  return (
    <StyledDialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <StyledDialogTitle>
        <Typography variant="h5" component="h2" sx={{ fontWeight: 700 }}>
          {project.title}
        </Typography>
        <IconButton onClick={onClose} sx={{ color: '#FFFFFF' }}>
          <CloseIcon />
        </IconButton>
      </StyledDialogTitle>
      
      <StyledDialogContent>
        <Typography
          variant="h6"
          sx={{
            color: '#E50914',
            mb: 2,
            fontWeight: 600,
            fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
          }}
        >
          {project.subtitle}
        </Typography>

        <Box sx={{ mb: 3 }}>
          {project.tags.map((tag) => (
            <TagChip key={tag} label={tag} size="small" />
          ))}
        </Box>

        <Divider sx={{ my: 3, borderColor: 'rgba(229, 9, 20, 0.3)' }} />

        <Typography
          variant="h6"
          sx={{
            color: '#E50914',
            mb: 2,
            fontWeight: 600,
            fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
          }}
        >
          Project Abstract
        </Typography>
        
        <Typography
          variant="body1"
          sx={{
            mb: 3,
            lineHeight: 1.7,
            color: '#E0E0E0',
            fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
            textAlign: 'justify',
          }}
        >
          {project.abstract}
        </Typography>

        <Divider sx={{ my: 3, borderColor: 'rgba(229, 9, 20, 0.3)' }} />

        <Typography
          variant="h6"
          sx={{
            color: '#E50914',
            mb: 2,
            fontWeight: 600,
            fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
          }}
        >
          Architecture & Approach
        </Typography>
        
        <Typography
          variant="body1"
          sx={{
            mb: 3,
            lineHeight: 1.7,
            color: '#E0E0E0',
            fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
            textAlign: 'justify',
          }}
        >
          {project.architecture}
        </Typography>

        <Divider sx={{ my: 3, borderColor: 'rgba(229, 9, 20, 0.3)' }} />

        <Typography
          variant="h6"
          sx={{
            color: '#E50914',
            mb: 2,
            fontWeight: 600,
            fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
          }}
        >
          Key Technologies
        </Typography>
        
        <Box component="ul" sx={{ pl: 2, color: '#E0E0E0' }}>
          {project.technologies.map((tech, index) => (
            <Typography
              key={index}
              component="li"
              variant="body1"
              sx={{
                mb: 1,
                lineHeight: 1.6,
                fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
              }}
            >
              {tech}
            </Typography>
          ))}
        </Box>
      </StyledDialogContent>

      <DialogActions sx={{ backgroundColor: 'rgba(0, 0, 0, 0.8)', p: 2 }}>
        <Button
          onClick={onClose}
          sx={{
            color: '#E50914',
            fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
            fontWeight: 600,
            '&:hover': {
              backgroundColor: 'rgba(229, 9, 20, 0.1)',
            },
          }}
        >
          Close
        </Button>
      </DialogActions>
    </StyledDialog>
  );
};

export default ProjectModal;
