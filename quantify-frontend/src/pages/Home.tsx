/**
 * Home/Dashboard Page for Quantify
 * Shows available apps
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Chip,
} from '@mui/material';
import {
  TrendingUp,
  ArrowForward,
} from '@mui/icons-material';

interface AppCard {
  id: string;
  name: string;
  description: string;
  path: string;
  icon: React.ReactNode;
  available: boolean;
}

const AVAILABLE_APPS: AppCard[] = [
  {
    id: 'quanto',
    name: 'Quanto',
    description: 'Quantitative forecasting and economic data analysis',
    path: '/apps/quanto',
    icon: <TrendingUp sx={{ fontSize: 56, color: '#00bfff' }} />,
    available: true,
  },
  {
    id: 'app2',
    name: 'App 2',
    description: 'Coming soon - another analytics tool',
    path: '/apps/app2',
    icon: <TrendingUp sx={{ fontSize: 56, color: '#666' }} />,
    available: false,
  },
  {
    id: 'app3',
    name: 'App 3',
    description: 'Coming soon - data visualization suite',
    path: '/apps/app3',
    icon: <TrendingUp sx={{ fontSize: 56, color: '#666' }} />,
    available: false,
  },
];

export default function Home() {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        p: { xs: 3, md: 5 },
        maxWidth: '1200px',
        mx: 'auto',
      }}
    >
      <Typography
        variant="h3"
        sx={{
          color: '#eee',
          fontWeight: 700,
          mb: 1,
          fontSize: { xs: '2rem', md: '3rem' },
        }}
      >
        Welcome to Quantify
      </Typography>
      <Typography
        variant="h6"
        sx={{
          color: '#aaa',
          mb: 4,
          fontSize: { xs: '1rem', md: '1.25rem' },
        }}
      >
        Your unified platform for quantitative analytics software
      </Typography>

      {/* Apps Grid */}
      <Grid container spacing={3}>
        {AVAILABLE_APPS.map((app) => (
          <Grid item xs={12} sm={6} md={4} key={app.id}>
            <Card
              sx={{
                backgroundColor: '#1a1a1a',
                border: '2px solid #333',
                borderRadius: 3,
                height: '100%',
                transition: 'all 0.3s ease',
                opacity: app.available ? 1 : 0.6,
                '&:hover': app.available ? {
                  borderColor: '#00bfff',
                  boxShadow: '0 8px 24px rgba(0, 191, 255, 0.2)',
                  transform: 'translateY(-4px)',
                } : {},
              }}
            >
              <CardContent sx={{ p: 4 }}>
                {/* Icon */}
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'center',
                    mb: 3,
                  }}
                >
                  {app.icon}
                </Box>

                {/* App Name */}
                <Typography
                  variant="h4"
                  sx={{
                    color: '#eee',
                    fontWeight: 700,
                    textAlign: 'center',
                    mb: 2,
                  }}
                >
                  {app.name}
                </Typography>

                {/* Description */}
                <Typography
                  variant="body1"
                  sx={{
                    color: '#aaa',
                    textAlign: 'center',
                    mb: 3,
                    minHeight: '48px',
                  }}
                >
                  {app.description}
                </Typography>

                {/* CTA Button or Coming Soon Chip */}
                {app.available ? (
                  <Button
                    fullWidth
                    variant="contained"
                    size="large"
                    endIcon={<ArrowForward />}
                    onClick={() => navigate(app.path)}
                    sx={{
                      backgroundColor: '#00bfff',
                      color: '#fff',
                      py: 1.5,
                      fontSize: '1rem',
                      fontWeight: 600,
                      textTransform: 'none',
                      borderRadius: 2,
                      '&:hover': {
                        backgroundColor: '#0099cc',
                      },
                    }}
                  >
                    Open App
                  </Button>
                ) : (
                  <Chip
                    label="Coming Soon"
                    sx={{
                      width: '100%',
                      py: 2,
                      backgroundColor: '#333',
                      color: '#666',
                      fontSize: '0.9rem',
                    }}
                  />
                )}
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
