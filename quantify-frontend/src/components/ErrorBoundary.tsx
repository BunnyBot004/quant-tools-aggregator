/**
 * Error Boundary Component
 * Catches JavaScript errors anywhere in the child component tree
 * and displays a fallback UI instead of crashing the entire app
 */

import React, { Component, ErrorInfo, ReactNode } from 'react';
import { Box, Button, Typography, Paper } from '@mui/material';
import { Warning, Refresh } from '@mui/icons-material';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
    };
  }

  static getDerivedStateFromError(error: Error): State {
    // Update state so the next render will show the fallback UI
    return {
      hasError: true,
      error,
      errorInfo: null,
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // Log error to console for debugging
    console.error('Error caught by boundary:', error, errorInfo);

    this.setState({
      error,
      errorInfo,
    });

    // You can also log the error to an error reporting service here
    // Example: logErrorToService(error, errorInfo);
  }

  handleReload = () => {
    window.location.reload();
  };

  handleReset = () => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
    });
  };

  render() {
    if (this.state.hasError) {
      return (
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '100vh',
            backgroundColor: '#0a0a0a',
            p: 3,
          }}
        >
          <Paper
            sx={{
              maxWidth: 600,
              p: 5,
              backgroundColor: '#1a1a1a',
              border: '2px solid #ff5555',
              borderRadius: 3,
              textAlign: 'center',
            }}
          >
            {/* Error Icon */}
            <Warning
              sx={{
                fontSize: 80,
                color: '#ff5555',
                mb: 2,
              }}
            />

            {/* Error Title */}
            <Typography
              variant="h4"
              sx={{
                color: '#eee',
                fontWeight: 700,
                mb: 2,
              }}
            >
              Something went wrong
            </Typography>

            {/* Error Message */}
            <Typography
              variant="body1"
              sx={{
                color: '#aaa',
                mb: 4,
              }}
            >
              We're sorry for the inconvenience. An unexpected error has occurred.
            </Typography>

            {/* Error Details (in development) */}
            {import.meta.env.DEV && this.state.error && (
              <Box
                sx={{
                  backgroundColor: '#0a0a0a',
                  p: 2,
                  borderRadius: 2,
                  mb: 3,
                  textAlign: 'left',
                  overflow: 'auto',
                }}
              >
                <Typography
                  variant="caption"
                  sx={{
                    color: '#ff5555',
                    fontFamily: 'monospace',
                    display: 'block',
                    whiteSpace: 'pre-wrap',
                  }}
                >
                  {this.state.error.toString()}
                  {this.state.errorInfo && (
                    <>
                      {'\n\n'}
                      {this.state.errorInfo.componentStack}
                    </>
                  )}
                </Typography>
              </Box>
            )}

            {/* Action Buttons */}
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
              <Button
                variant="contained"
                startIcon={<Refresh />}
                onClick={this.handleReload}
                sx={{
                  backgroundColor: '#00bfff',
                  '&:hover': {
                    backgroundColor: '#0099cc',
                  },
                }}
              >
                Reload Page
              </Button>
              <Button
                variant="outlined"
                onClick={this.handleReset}
                sx={{
                  borderColor: '#666',
                  color: '#aaa',
                  '&:hover': {
                    borderColor: '#999',
                    backgroundColor: '#1a1a1a',
                  },
                }}
              >
                Try Again
              </Button>
            </Box>
          </Paper>
        </Box>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
