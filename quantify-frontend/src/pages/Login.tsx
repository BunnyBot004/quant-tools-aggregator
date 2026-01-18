/**
 * Login Page for Quantify
 * Unified authentication for all apps in the suite
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Button, Container, Typography, Paper } from '@mui/material';
import { Google } from '@mui/icons-material';
import { useAuth } from '../contexts/AuthContext';

export default function Login() {
  const navigate = useNavigate();
  const { user, signInWithGoogle } = useAuth();

  // Redirect if already logged in
  React.useEffect(() => {
    if (user) {
      navigate('/', { replace: true });
    }
  }, [user, navigate]);

  const handleGoogleSignIn = async () => {
    try {
      await signInWithGoogle();
    } catch (error) {
      console.error('Sign in error:', error);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#0a0a0a',
      }}
    >
      <Container maxWidth="sm">
        <Paper
          elevation={3}
          sx={{
            padding: 5,
            backgroundColor: '#1e1e1e',
            border: '1px solid #333',
          }}
        >
          {/* Logo/Title */}
          <Typography
            variant="h3"
            align="center"
            sx={{
              fontWeight: 700,
              color: '#00bfff',
              mb: 1,
            }}
          >
            Quantify
          </Typography>

          <Typography
            variant="body1"
            align="center"
            sx={{
              color: '#aaa',
              mb: 5,
            }}
          >
            Your unified platform for quantitative analytics software
          </Typography>

          {/* Sign in button */}
          <Button
            fullWidth
            variant="contained"
            size="large"
            startIcon={<Google />}
            onClick={handleGoogleSignIn}
            sx={{
              backgroundColor: '#00bfff',
              color: '#fff',
              py: 1.5,
              textTransform: 'none',
              fontSize: '1.1rem',
              '&:hover': {
                backgroundColor: '#0099cc',
              },
            }}
          >
            Sign in with Google
          </Button>

          {/* Info text */}
          <Typography
            variant="caption"
            align="center"
            sx={{
              display: 'block',
              mt: 3,
              color: '#666',
            }}
          >
            One account for all Quantify apps
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
}
