/**
 * Main App Component for Quantify
 * Sets up routing and authentication
 */

import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Box } from '@mui/material';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import TopNav from './components/layout/TopNav';
import DevBlog from './components/DevBlog';
import Login from './pages/Login';
import Home from './pages/Home';
import QuantoApp from './pages/QuantoApp';
import AuthCallback from './pages/AuthCallback';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/auth/callback" element={<AuthCallback />} />

          {/* Protected routes */}
          <Route
            path="/*"
            element={
              <ProtectedRoute>
                <Box
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    height: '100vh',
                    backgroundColor: '#0a0a0a',
                  }}
                >
                  <TopNav />

                  {/* Main layout: Content + Sidebar */}
                  <Box
                    sx={{
                      display: 'flex',
                      flexGrow: 1,
                      mt: '60px', // Height of TopNav
                      overflow: 'hidden',
                      width: '100%',
                    }}
                  >
                    {/* LEFT: Narrow apps section */}
                    <Box
                      component="main"
                      sx={{
                        width: { xs: '100%', lg: '20%' }, // Full width on mobile, 2/10 on desktop
                        flexShrink: 0,
                        overflow: 'auto',
                        backgroundColor: '#0a0a0a',
                        borderRight: { lg: '1px solid #333' },
                      }}
                    >
                      <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/apps/quanto" element={<QuantoApp />} />
                        {/* Add more app routes here */}
                        <Route path="*" element={<Navigate to="/" replace />} />
                      </Routes>
                    </Box>

                    {/* RIGHT: Wide blog/content area */}
                    <Box
                      sx={{
                        flexGrow: 1,
                        backgroundColor: '#0f0f0f',
                        overflow: 'auto',
                        display: { xs: 'none', lg: 'block' }, // Hidden on mobile
                      }}
                    >
                      <DevBlog />
                    </Box>
                  </Box>
                </Box>
              </ProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
