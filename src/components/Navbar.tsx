"use client";

import React, { useState, useEffect } from 'react';
import {
  AppBar, Toolbar, Typography, Button, IconButton,
  Box, Drawer, List, ListItem, ListItemButton, ListItemText,
  Container, useScrollTrigger, Slide
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { name: 'Home', path: '/' },
  { name: 'Experience', path: '/experience' },
  { name: 'Case Studies', path: '/projects' },
  { name: 'Connect', path: '/contact' },
];

function HideOnScroll({ children }: { children: React.ReactElement }) {
  const trigger = useScrollTrigger({ threshold: 50 });
  return (
    <Slide appear={false} direction="down" in={!trigger}>
      {children}
    </Slide>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleDrawerToggle = () => setMobileOpen((prev) => !prev);

  const drawer = (
    <Box
      sx={{
        height: '100%',
        background: 'rgba(13,13,26,0.98)',
        backdropFilter: 'blur(20px)',
        display: 'flex',
        flexDirection: 'column',
        pt: 2,
      }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', px: 3, pb: 4 }}>
        <Typography
          component={Link}
          href="/"
          onClick={handleDrawerToggle}
          sx={{
            fontFamily: '"JetBrains Mono", monospace',
            fontWeight: 700,
            fontSize: '1.1rem',
            background: 'linear-gradient(135deg, #6750A4, #B388FF)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            textDecoration: 'none',
          }}
        >
          {'<PK />'}
        </Typography>
        <IconButton onClick={handleDrawerToggle} sx={{ color: '#B388FF' }}>
          <CloseIcon />
        </IconButton>
      </Box>
      <List sx={{ px: 2 }}>
        {navItems.map((item) => {
          const isActive = pathname === item.path;
          return (
            <ListItem key={item.name} disablePadding sx={{ mb: 1 }}>
              <ListItemButton
                component={Link}
                href={item.path}
                onClick={handleDrawerToggle}
                sx={{
                  borderRadius: '12px',
                  py: 1.5,
                  background: isActive ? 'rgba(103,80,164,0.15)' : 'transparent',
                  border: isActive ? '1px solid rgba(103,80,164,0.4)' : '1px solid transparent',
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    background: 'rgba(103,80,164,0.1)',
                    border: '1px solid rgba(103,80,164,0.3)',
                  },
                }}
              >
                <ListItemText
                  primary={
                    <Typography
                      sx={{
                        fontFamily: '"Space Grotesk", sans-serif',
                        fontWeight: isActive ? 700 : 500,
                        color: isActive ? '#B388FF' : '#938F99',
                        fontSize: '1.05rem',
                      }}
                    >
                      {item.name}
                    </Typography>
                  }
                />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>
      <Box sx={{ mt: 'auto', px: 3, pb: 4 }}>
        <Button
          component={Link}
          href="/contact"
          onClick={handleDrawerToggle}
          variant="contained"
          fullWidth
          sx={{ borderRadius: '12px', py: 1.5 }}
        >
          Open to Work 🚀
        </Button>
      </Box>
    </Box>
  );

  return (
    <>
      <HideOnScroll>
        <AppBar
          component="nav"
          elevation={0}
          sx={{
            background: scrolled
              ? 'rgba(13,13,26,0.95)'
              : 'rgba(13,13,26,0.7)',
            backdropFilter: 'blur(20px)',
            borderBottom: scrolled
              ? '1px solid rgba(103,80,164,0.3)'
              : '1px solid rgba(103,80,164,0.1)',
            transition: 'all 0.4s ease',
            boxShadow: scrolled ? '0 4px 30px rgba(103,80,164,0.15)' : 'none',
          }}
        >
          <Container maxWidth="lg">
            <Toolbar disableGutters sx={{ height: 72 }}>
              {/* Mobile menu icon */}
              <IconButton
                color="inherit"
                aria-label="open navigation menu"
                edge="start"
                onClick={handleDrawerToggle}
                sx={{ mr: 2, display: { sm: 'none' }, color: '#B388FF' }}
              >
                <MenuIcon />
              </IconButton>

              {/* Logo */}
              <Typography
                variant="h6"
                component={Link}
                href="/"
                sx={{
                  flexGrow: 1,
                  fontFamily: '"JetBrains Mono", monospace',
                  fontWeight: 700,
                  fontSize: '1.15rem',
                  background: 'linear-gradient(135deg, #6750A4, #B388FF)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  textDecoration: 'none',
                  letterSpacing: '-0.5px',
                  '&:hover': { opacity: 0.8 },
                  transition: 'opacity 0.2s ease',
                }}
              >
                {'<PK />'}
              </Typography>

              {/* Desktop nav */}
              <Box sx={{ display: { xs: 'none', sm: 'flex' }, gap: 0.5, alignItems: 'center' }}>
                {navItems.map((item) => {
                  const isActive = pathname === item.path;
                  return (
                    <Button
                      key={item.name}
                      component={Link}
                      href={item.path}
                      aria-label={`Navigate to ${item.name}`}
                      sx={{
                        color: isActive ? '#B388FF' : '#938F99',
                        fontWeight: isActive ? 700 : 500,
                        px: 2,
                        py: 1,
                        fontSize: '0.92rem',
                        fontFamily: '"Space Grotesk", sans-serif',
                        position: 'relative',
                        overflow: 'visible',
                        borderRadius: '10px',
                        '&:hover': {
                          color: '#D7B8FF',
                          background: 'rgba(103,80,164,0.1)',
                        },
                        transition: 'all 0.2s ease',
                      }}
                    >
                      {item.name}
                      {isActive && (
                        <Box
                          sx={{
                            position: 'absolute',
                            bottom: 2,
                            left: '50%',
                            transform: 'translateX(-50%)',
                            width: '60%',
                            height: '2px',
                            background: 'linear-gradient(135deg, #6750A4, #B388FF)',
                            borderRadius: '2px',
                            boxShadow: '0 0 8px rgba(179,136,255,0.6)',
                          }}
                        />
                      )}
                    </Button>
                  );
                })}
                <Button
                  component={Link}
                  href="/contact"
                  variant="contained"
                  size="small"
                  aria-label="Open to work - contact Purvanshu"
                  sx={{ ml: 2, px: 3, py: 1, fontSize: '0.85rem' }}
                >
                  Open to Work 🚀
                </Button>
              </Box>
            </Toolbar>
          </Container>
        </AppBar>
      </HideOnScroll>
      {/* Spacer */}
      <Box sx={{ height: 72 }} />

      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', sm: 'none' },
          '& .MuiDrawer-paper': {
            boxSizing: 'border-box',
            width: 300,
            border: 'none',
          },
        }}
      >
        {drawer}
      </Drawer>
    </>
  );
}
