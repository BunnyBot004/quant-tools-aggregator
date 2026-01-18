/**
 * IframeContainer - Loads child apps in an iframe
 * Passes authentication token to child app via postMessage
 */

import React, { useEffect, useRef, useState } from 'react';
import { Box, CircularProgress, Typography } from '@mui/material';
import { useAuth } from '../../contexts/AuthContext';

interface IframeContainerProps {
  appUrl: string;
  appName: string;
}

export default function IframeContainer({ appUrl, appName }: IframeContainerProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const { session } = useAuth();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Send auth token to child app when iframe loads
  useEffect(() => {
    if (!iframeRef.current || !session) return;

    const iframe = iframeRef.current;

    const handleLoad = () => {
      setLoading(false);

      // Send auth token to child app
      if (iframe.contentWindow && session.access_token) {
        iframe.contentWindow.postMessage(
          {
            type: 'QUANTIFY_AUTH_TOKEN',
            token: session.access_token,
            user: session.user,
          },
          appUrl
        );
      }
    };

    const handleError = () => {
      setLoading(false);
      setError(`Failed to load ${appName}`);
    };

    iframe.addEventListener('load', handleLoad);
    iframe.addEventListener('error', handleError);

    return () => {
      iframe.removeEventListener('load', handleLoad);
      iframe.removeEventListener('error', handleError);
    };
  }, [session, appUrl, appName]);

  // Listen for messages from child app
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      // Only accept messages from the expected origin
      if (event.origin !== new URL(appUrl).origin) return;

      // Handle messages from child app
      if (event.data.type === 'CHILD_APP_READY') {
        console.log(`${appName} is ready`);
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [appUrl, appName]);

  if (error) {
    return (
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          height: '100%',
          color: '#ff5555',
        }}
      >
        <Typography variant="h6">{error}</Typography>
        <Typography variant="body2" sx={{ mt: 2, color: '#aaa' }}>
          Please check your network connection or try again later.
        </Typography>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        position: 'relative',
        width: '100%',
        height: '100%',
        backgroundColor: '#1a1a1a',
      }}
    >
      {loading && (
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#1a1a1a',
            zIndex: 1,
          }}
        >
          <CircularProgress sx={{ color: '#00bfff', mb: 2 }} />
          <Typography variant="body1" sx={{ color: '#eee' }}>
            Loading {appName}...
          </Typography>
        </Box>
      )}

      <iframe
        ref={iframeRef}
        src={appUrl}
        title={appName}
        style={{
          width: '100%',
          height: '100%',
          border: 'none',
          display: 'block',
        }}
        allow="clipboard-read; clipboard-write"
        sandbox="allow-same-origin allow-scripts allow-forms allow-popups allow-modals"
      />
    </Box>
  );
}
