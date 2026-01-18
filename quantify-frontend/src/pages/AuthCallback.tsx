/**
 * OAuth Callback Handler
 * Handles the redirect from Supabase OAuth and navigates to home
 */

import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, CircularProgress, Typography } from '@mui/material';
import { useAuth } from '../contexts/AuthContext';

export default function AuthCallback() {
  const navigate = useNavigate();
  const { user, loading } = useAuth();

  useEffect(() => {
    // Once auth state is determined, redirect to home
    if (!loading) {
      if (user) {
        // Successfully authenticated, go to home
        navigate('/', { replace: true });
      } else {
        // Authentication failed, go to login
        navigate('/login', { replace: true });
      }
    }
  }, [user, loading, navigate]);

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#0a0a0a',
        gap: 2,
      }}
    >
      <CircularProgress sx={{ color: '#00bfff' }} size={48} />
      <Typography variant="body1" sx={{ color: '#aaa' }}>
        Completing sign in...
      </Typography>
    </Box>
  );
}
