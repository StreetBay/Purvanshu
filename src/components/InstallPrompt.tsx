"use client";

import React, { useEffect, useState } from 'react';
import { Box, Typography, Button, IconButton, Slide } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import GetAppIcon from '@mui/icons-material/GetApp';

// Define the BeforeInstallPromptEvent interface for TypeScript
interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{
    outcome: 'accepted' | 'dismissed';
    platform: string;
  }>;
  prompt(): Promise<void>;
}

export default function InstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showPrompt, setShowPrompt] = useState(false);

  useEffect(() => {
    // Check if user already dismissed or installed
    const hasDismissed = localStorage.getItem('pwa_prompt_dismissed');
    if (hasDismissed) return;

    const handleBeforeInstallPrompt = (e: Event) => {
      // Prevent Chrome 67 and earlier from automatically showing the prompt
      e.preventDefault();
      // Stash the event so it can be triggered later
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      // Wait a few seconds before showing the prompt to not overwhelm the user
      setTimeout(() => {
        setShowPrompt(true);
      }, 3500);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    
    // Show the install prompt natively
    deferredPrompt.prompt();
    
    // Wait for the user to respond to the prompt
    const { outcome } = await deferredPrompt.userChoice;
    
    if (outcome === 'accepted') {
      console.log('User accepted the A2HS prompt');
    } else {
      console.log('User dismissed the A2HS prompt');
    }
    
    // We can't use the prompt again, discard it
    setDeferredPrompt(null);
    setShowPrompt(false);
  };

  const handleDismiss = () => {
    setShowPrompt(false);
    // Remember the user's choice for 7 days, or forever. Let's do forever for simplicity.
    localStorage.setItem('pwa_prompt_dismissed', 'true');
  };

  return (
    <Slide direction="up" in={showPrompt} mountOnEnter unmountOnExit>
      <Box
        sx={{
          position: 'fixed',
          bottom: { xs: 16, sm: 24 },
          left: { xs: 16, sm: 24 },
          right: { xs: 16, sm: 'auto' },
          zIndex: 9999,
          maxWidth: 400,
          background: 'rgba(17, 17, 36, 0.95)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 77, 109, 0.2)',
          borderRadius: '16px',
          p: 2.5,
          boxShadow: '0 24px 48px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.05)',
          display: 'flex',
          flexDirection: 'column',
          gap: 1.5,
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
            <Box
              sx={{
                width: 48,
                height: 48,
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #FF4D6D, #FF8E53)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: '"Clash Display", sans-serif',
                fontWeight: 700,
                fontSize: '1.4rem',
                color: '#fff',
                flexShrink: 0,
                boxShadow: '0 4px 16px rgba(255,77,109,0.4)',
              }}
            >
              PK
            </Box>
            <Box>
              <Typography
                sx={{
                  color: 'var(--text-primary)',
                  fontFamily: '"Clash Display", sans-serif',
                  fontWeight: 600,
                  fontSize: '1.05rem',
                  lineHeight: 1.2,
                }}
              >
                Install Portfolio
              </Typography>
              <Typography sx={{ color: 'var(--text-muted)', fontSize: '0.8rem', mt: 0.25 }}>
                Add to your home screen for quick access.
              </Typography>
            </Box>
          </Box>
          <IconButton
            size="small"
            onClick={handleDismiss}
            sx={{ color: 'var(--text-muted)', '&:hover': { color: 'var(--text-primary)' }, ml: 1, mt: -0.5, mr: -0.5 }}
          >
            <CloseIcon fontSize="small" />
          </IconButton>
        </Box>

        <Box sx={{ display: 'flex', gap: 1.5, mt: 1 }}>
          <Button
            fullWidth
            onClick={handleDismiss}
            sx={{
              color: 'var(--text-muted)',
              border: '1px solid rgba(255,255,255,0.1)',
              '&:hover': { background: 'rgba(255,255,255,0.05)', borderColor: 'rgba(255,255,255,0.2)' },
            }}
          >
            Not Now
          </Button>
          <Button
            fullWidth
            variant="contained"
            onClick={handleInstall}
            startIcon={<GetAppIcon />}
            sx={{
              background: 'linear-gradient(135deg, #FF4D6D, #FF8E53)',
              boxShadow: '0 4px 16px rgba(255,77,109,0.3)',
              '&:hover': {
                background: 'linear-gradient(135deg, #ff6080, #FF9B65)',
                boxShadow: '0 6px 24px rgba(255,77,109,0.5)',
              },
            }}
          >
            Install App
          </Button>
        </Box>
      </Box>
    </Slide>
  );
}
