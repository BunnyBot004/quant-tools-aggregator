/**
 * TopNav - Main navigation bar for Quantify
 * Contains logo, app switcher, and user menu
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Menu,
  MenuItem,
  Button,
  Box,
} from '@mui/material';
import { AccountCircle, Apps } from '@mui/icons-material';
import { useAuth } from '../../contexts/AuthContext';

interface App {
  id: string;
  name: string;
  path: string;
  url?: string; // For iframe-loaded apps
}

// Available apps in the Quantify suite
const APPS: App[] = [
  {
    id: 'quanto',
    name: 'Quanto',
    path: '/apps/quanto',
    url: 'https://quanto.pages.dev', // Production Quanto URL
  },
  // Add more apps here as they're developed
  // {
  //   id: 'app2',
  //   name: 'App 2',
  //   path: '/apps/app2',
  //   url: 'https://app2.example.com',
  // },
];

export default function TopNav() {
  const navigate = useNavigate();
  const { user, signOut } = useAuth();

  const [appMenuAnchor, setAppMenuAnchor] = useState<null | HTMLElement>(null);
  const [userMenuAnchor, setUserMenuAnchor] = useState<null | HTMLElement>(null);

  const handleAppMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAppMenuAnchor(event.currentTarget);
  };

  const handleAppMenuClose = () => {
    setAppMenuAnchor(null);
  };

  const handleAppSelect = (app: App) => {
    navigate(app.path);
    handleAppMenuClose();
  };

  const handleUserMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setUserMenuAnchor(event.currentTarget);
  };

  const handleUserMenuClose = () => {
    setUserMenuAnchor(null);
  };

  const handleSignOut = async () => {
    try {
      await signOut();
      navigate('/login');
    } catch (error) {
      console.error('Sign out error:', error);
    }
    handleUserMenuClose();
  };

  return (
    <AppBar
      position="fixed"
      sx={{
        backgroundColor: '#1e1e1e',
        borderBottom: '1px solid #333',
        boxShadow: 'none',
      }}
    >
      <Toolbar sx={{ minHeight: '60px !important' }}>
        {/* Logo */}
        <Typography
          variant="h6"
          component="div"
          sx={{
            flexGrow: 0,
            fontWeight: 700,
            color: '#00bfff',
            cursor: 'pointer',
            mr: 4,
          }}
          onClick={() => navigate('/')}
        >
          Quantify
        </Typography>

        {/* App Switcher */}
        <Button
          startIcon={<Apps />}
          onClick={handleAppMenuOpen}
          sx={{
            color: '#eee',
            textTransform: 'none',
            '&:hover': { backgroundColor: '#333' },
          }}
        >
          Apps
        </Button>
        <Menu
          anchorEl={appMenuAnchor}
          open={Boolean(appMenuAnchor)}
          onClose={handleAppMenuClose}
          PaperProps={{
            sx: {
              backgroundColor: '#2a2a2a',
              color: '#eee',
              mt: 1,
            },
          }}
        >
          {APPS.map((app) => (
            <MenuItem
              key={app.id}
              onClick={() => handleAppSelect(app)}
              sx={{
                '&:hover': { backgroundColor: '#333' },
              }}
            >
              {app.name}
            </MenuItem>
          ))}
        </Menu>

        {/* Spacer */}
        <Box sx={{ flexGrow: 1 }} />

        {/* User Menu */}
        {user && (
          <>
            <IconButton
              size="large"
              onClick={handleUserMenuOpen}
              sx={{ color: '#eee' }}
            >
              <AccountCircle />
            </IconButton>
            <Menu
              anchorEl={userMenuAnchor}
              open={Boolean(userMenuAnchor)}
              onClose={handleUserMenuClose}
              PaperProps={{
                sx: {
                  backgroundColor: '#2a2a2a',
                  color: '#eee',
                  mt: 1,
                },
              }}
            >
              <MenuItem disabled>
                {user.email}
              </MenuItem>
              <MenuItem onClick={handleSignOut}>Sign Out</MenuItem>
            </Menu>
          </>
        )}
      </Toolbar>
    </AppBar>
  );
}
