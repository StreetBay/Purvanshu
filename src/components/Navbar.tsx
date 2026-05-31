"use client";

import React, { useState, useEffect } from 'react';
import {
  AppBar, Toolbar, IconButton, Box, Drawer, Container, useScrollTrigger, Slide
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { name: 'Home',        path: '/' },
  { name: 'Experience',  path: '/experience' },
  { name: 'Case Studies',path: '/projects' },
  { name: 'Connect',     path: '/contact' },
];

function HideOnScroll({ children }: { children: React.ReactElement }) {
  const trigger = useScrollTrigger({ threshold: 60 });
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <Slide appear={false} direction="down" in={mounted ? !trigger : true}>
      {children}
    </Slide>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleDrawerToggle = () => setMobileOpen((prev) => !prev);

  /* ── MOBILE DRAWER ── */
  const drawer = (
    <Box
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        pt: 3,
        pb: 4,
      }}
    >
      {/* Drawer header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', px: 3, mb: 5 }}>
        {/* Logo */}
        <Box
          component={Link}
          href="/"
          onClick={handleDrawerToggle}
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1.5,
            textDecoration: 'none',
          }}
        >
          <Box
            sx={{
              width: 36,
              height: 36,
              borderRadius: '8px',
              background: 'linear-gradient(135deg, #FF4D6D, #FF8E53)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: '"Clash Display", sans-serif',
              fontWeight: 700,
              fontSize: '0.95rem',
              color: '#fff',
              flexShrink: 0,
            }}
          >
            PK
          </Box>
          <Box
            sx={{
              fontFamily: '"Fira Code", monospace',
              fontSize: '0.78rem',
              color: 'rgba(242,242,255,0.4)',
              letterSpacing: '0.05em',
            }}
          >
            /portfolio
          </Box>
        </Box>
        <IconButton
          onClick={handleDrawerToggle}
          aria-label="Close navigation menu"
          sx={{ color: '#7F8CAD', '&:hover': { color: '#FF4D6D' }, transition: 'color 0.18s ease' }}
        >
          <CloseIcon />
        </IconButton>
      </Box>

      {/* Nav links */}
      <Box sx={{ px: 3, display: 'flex', flexDirection: 'column', gap: 0 }}>
        {navItems.map((item, i) => {
          const isActive = pathname === item.path;
          return (
            <Box
              key={item.name}
              component={Link}
              href={item.path}
              onClick={handleDrawerToggle}
              aria-label={`Navigate to ${item.name}`}
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 2,
                py: 2.5,
                borderBottom: '1px solid rgba(255,255,255,0.05)',
                textDecoration: 'none',
                color: isActive ? '#FF4D6D' : '#7F8CAD',
                fontFamily: '"Clash Display", sans-serif',
                fontWeight: 600,
                fontSize: '1.5rem',
                letterSpacing: '-0.01em',
                transition: 'color 0.18s ease',
                '&:hover': { color: '#F2F2FF' },
                '&:last-child': { borderBottom: 'none' },
                animation: `navItemIn 0.4s cubic-bezier(0.16,1,0.3,1) ${i * 0.05}s both`,
              }}
            >
              {isActive && (
                <Box
                  component="span"
                  sx={{
                    width: 6,
                    height: 6,
                    borderRadius: '50%',
                    background: '#FF4D6D',
                    boxShadow: '0 0 8px #FF4D6D',
                    flexShrink: 0,
                  }}
                />
              )}
              {item.name}
            </Box>
          );
        })}
      </Box>

      {/* CTA */}
      <Box sx={{ mt: 'auto', px: 3 }}>
        <Box
          component={Link}
          href="/contact"
          onClick={handleDrawerToggle}
          aria-label="Contact Purvanshu"
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 1.5,
            py: 1.5,
            px: 3,
            borderRadius: '10px',
            background: 'linear-gradient(135deg, #FF4D6D, #FF8E53)',
            color: '#fff',
            fontFamily: '"Satoshi", sans-serif',
            fontWeight: 600,
            fontSize: '0.95rem',
            textDecoration: 'none',
            boxShadow: '0 4px 20px rgba(255,77,109,0.35)',
            transition: 'all 0.18s ease',
            '&:hover': {
              boxShadow: '0 8px 32px rgba(255,77,109,0.5)',
              transform: 'translateY(-1px)',
            },
          }}
        >
          <Box className="status-dot" />
          Open to Work
        </Box>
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
            background: scrolled ? 'rgba(6,6,15,0.92)' : 'rgba(6,6,15,0.6)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            borderBottom: scrolled
              ? '1px solid rgba(255,255,255,0.08)'
              : '1px solid rgba(255,255,255,0.04)',
            transition: 'all 0.4s ease',
            boxShadow: scrolled ? '0 1px 40px rgba(0,0,0,0.5)' : 'none',
          }}
        >
          <Container maxWidth="lg">
            <Toolbar disableGutters sx={{ height: 70, gap: 3 }}>
              {/* Mobile menu */}
              <IconButton
                color="inherit"
                aria-label="Open navigation menu"
                edge="start"
                onClick={handleDrawerToggle}
                sx={{
                  display: { sm: 'none' },
                  color: '#7F8CAD',
                  '&:hover': { color: '#FF4D6D' },
                  transition: 'color 0.18s ease',
                }}
              >
                <MenuIcon />
              </IconButton>

              {/* Logo */}
              <Box
                component={Link}
                href="/"
                aria-label="Purvanshu Kamdar — Home"
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1.5,
                  flexGrow: 1,
                  textDecoration: 'none',
                  '&:hover .logo-box': {
                    boxShadow: '0 0 16px rgba(255,77,109,0.5)',
                    transform: 'rotate(-4deg) scale(1.05)',
                  },
                }}
              >
                <Box
                  className="logo-box"
                  sx={{
                    width: 34,
                    height: 34,
                    borderRadius: '8px',
                    background: 'linear-gradient(135deg, #FF4D6D, #FF8E53)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: '"Clash Display", sans-serif',
                    fontWeight: 700,
                    fontSize: '0.88rem',
                    color: '#fff',
                    flexShrink: 0,
                    transition: 'all 0.25s cubic-bezier(0.34,1.56,0.64,1)',
                  }}
                >
                  PK
                </Box>
                <Box
                  sx={{
                    display: { xs: 'none', sm: 'block' },
                    fontFamily: '"Fira Code", monospace',
                    fontSize: '0.72rem',
                    color: 'rgba(242,242,255,0.35)',
                    letterSpacing: '0.04em',
                  }}
                >
                  /portfolio
                </Box>
              </Box>

              {/* Desktop nav */}
              <Box sx={{ display: { xs: 'none', sm: 'flex' }, alignItems: 'center', gap: 3 }}>
                {navItems.map((item) => {
                  const isActive = pathname === item.path;
                  return (
                    <Box
                      key={item.name}
                      component={Link}
                      href={item.path}
                      aria-label={`Navigate to ${item.name}`}
                      className={`nav-link${isActive ? ' active' : ''}`}
                      sx={{ textDecoration: 'none' }}
                    >
                      {item.name}
                    </Box>
                  );
                })}

                {/* CTA button */}
                <Box
                  component={Link}
                  href="/contact"
                  aria-label="Open to work — contact Purvanshu"
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    px: 2.5,
                    py: 1,
                    borderRadius: '8px',
                    background: 'linear-gradient(135deg, #FF4D6D, #FF8E53)',
                    color: '#fff',
                    fontFamily: '"Satoshi", sans-serif',
                    fontWeight: 600,
                    fontSize: '0.82rem',
                    textDecoration: 'none',
                    boxShadow: '0 4px 16px rgba(255,77,109,0.3)',
                    transition: 'all 0.18s ease',
                    whiteSpace: 'nowrap',
                    '&:hover': {
                      boxShadow: '0 6px 24px rgba(255,77,109,0.5)',
                      transform: 'translateY(-1px)',
                    },
                  }}
                >
                  <Box className="status-dot" sx={{ width: '6px !important', height: '6px !important' }} />
                  Open to Work
                </Box>
              </Box>
            </Toolbar>
          </Container>
        </AppBar>
      </HideOnScroll>

      {/* Toolbar spacer */}
      <Box sx={{ height: 70 }} />

      {/* Mobile drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', sm: 'none' },
          '& .MuiDrawer-paper': {
            boxSizing: 'border-box',
            width: '85vw',
            maxWidth: 360,
            border: 'none',
          },
        }}
      >
        {drawer}
      </Drawer>
    </>
  );
}
