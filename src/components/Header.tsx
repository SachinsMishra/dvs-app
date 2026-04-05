'use client';
import React, { useState, useRef, useEffect } from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Container from '@mui/material/Container';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import InputBase from '@mui/material/InputBase';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Collapse from '@mui/material/Collapse';
import Divider from '@mui/material/Divider';
import SearchIcon from '@mui/icons-material/Search';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import PhoneIcon from '@mui/icons-material/Phone';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import LocationOnIcon from '@mui/icons-material/LocationOn';

const navLinks = [
  {
    label: 'Benefits & Services',
    href: '#',
    children: [
      { label: 'All Benefits & Services', href: '#' },
      { label: 'Disability Claims & Pensions', href: '#' },
    ],
  },
  { label: 'Healthcare', href: '#' },
  { label: 'Education Services', href: '#' },
  { label: 'Employment & Transition', href: '#' },
  { label: 'Housing & Financial Assistance', href: '#' },
];

const Pipe = () => (
  <Box sx={{ width: '1px', height: 28, bgcolor: '#c8cedd', mx: 0.5, flexShrink: 0 }} />
);

export default function Header() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);
  // Add these states at the top of your component
  const [displayPrefsOpen, setDisplayPrefsOpen] = useState(false);
  const [textSize, setTextSize] = useState<'small' | 'medium' | 'large'>('medium');
  const [colorTheme, setColorTheme] = useState<'blue' | 'red' | 'yellow'>('blue');

  // Color theme circle component
  const ThemeCircle = ({ colors, value }: { colors: [string, string], value: 'blue' | 'red' | 'yellow' }) => (
    <Box
      onClick={() => setColorTheme(value)}
      sx={{
        width: 36,
        height: 36,
        borderRadius: '50%',
        cursor: 'pointer',
        overflow: 'hidden',
        border: colorTheme === value ? '2px solid #1b2a4a' : '2px solid transparent',
        display: 'flex',
        flexShrink: 0,
      }}
    >
      {/* Left half */}
      <Box sx={{ width: '50%', height: '100%', bgcolor: colors[0] }} />
      {/* Right half */}
      <Box sx={{ width: '50%', height: '100%', bgcolor: colors[1] }} />
    </Box>
  );
  // Auto-focus input when search opens
  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchRef.current?.focus(), 50);
    }
  }, [searchOpen]);

  return (
    <>
      <AppBar
        position="sticky"
        sx={{
          bgcolor: 'white',
          color: 'text.primary',
          boxShadow: '0 2px 6px rgba(0,0,0,0.08)',
          borderBottom: '3px solid #1b2a4a',
          zIndex: 1100,
        }}
      >
        <Container maxWidth="xl" disableGutters>
          <Toolbar
            sx={{
              px: { xs: 2, md: 3 },
              minHeight: { xs: 64, md: 80 },
              justifyContent: 'space-between',
              gap: 2,
            }}
          >
            {/* Logo */}
            <Box
              component="a"
              href="/"
              sx={{ display: { md: 'flex', sm: 'none' }, alignItems: 'center', flexShrink: 0, textDecoration: 'none' }}
            >
              <Box
                component="img"
                src="https://dvs-virginia-ux-prototype.vercel.app/src/assets/logo/dvs-logo-full-color.png"
                alt="Virginia Department of Veterans Services"
                sx={{ height: { xs: 52, md: 70 }, width: 'auto' }}
              />
            </Box>

            {/* Right actions */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>

              {/* Animated search field — slides in from right */}
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  overflow: 'hidden',
                  // Animate width and opacity
                  width: searchOpen ? { xs: '160px', sm: '280px', md: '340px' } : '0px',
                  opacity: searchOpen ? 1 : 0,
                  transition: 'width 0.35s cubic-bezier(0.4,0,0.2,1), opacity 0.3s ease',
                  mr: searchOpen ? 1 : 0,
                }}
              >
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    width: '100%',
                    border: '1.5px solid #c8cedd',
                    borderRadius: '999px',
                    px: 2,
                    py: 0.5,
                    bgcolor: 'white',
                    '&:focus-within': {
                      borderColor: '#1b2a4a',
                    },
                  }}
                >
                  <InputBase
                    inputRef={searchRef}
                    placeholder="Search veterans services..."
                    sx={{ flex: 1, fontSize: '0.9rem', color: '#1b2a4a' }}
                    onKeyDown={(e) => {
                      if (e.key === 'Escape') setSearchOpen(false);
                    }}
                  />
                  {/* X to close inside field */}
                  {searchOpen && (
                    <IconButton
                      size="small"
                      onClick={() => setSearchOpen(false)}
                      sx={{ p: 0.25, color: '#9aa5b4' }}
                    >
                      <CloseIcon sx={{ fontSize: 16 }} />
                    </IconButton>
                  )}
                </Box>
              </Box>

              {/* Search icon button */}
              <IconButton
                sx={{ color: '#1b2a4a' }}
                aria-label="search"
                onClick={() => setSearchOpen(!searchOpen)}
              >
                <SearchIcon sx={{ fontSize: 22 }} />
              </IconButton>

              <Pipe />

              {/* Account icon */}
              <IconButton sx={{ color: '#1b2a4a' }} aria-label="account">
                <AccountCircleIcon sx={{ fontSize: 22 }} />
              </IconButton>

              <Pipe />

              {/* aA — HIDE on mobile, show md+ */}
              <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'baseline', px: 1 }}>
                <Typography component="span" onClick={() => setTextSize('normal')}
                  sx={{ fontSize: '0.85rem', fontWeight: textSize === 'normal' ? 700 : 400, color: '#1b2a4a' }}>
                  a
                </Typography>
                <Typography component="span" onClick={() => setTextSize('large')}
                  sx={{ fontSize: '1.15rem', fontWeight: textSize === 'large' ? 700 : 500, color: '#1b2a4a' }}>
                  A
                </Typography>
              </Box>


              <Box sx={{ display: { xs: 'none', md: 'flex' } }}>
                <Pipe />
              </Box>

              {/* 988 Crisis Line */}
              <Button
                component="a"
                href="tel:988"
                variant="contained"
                size="small"
                disableRipple
                sx={{
                  display: { xs: 'none', sm: 'flex' },
                  bgcolor: '#a01c2e',
                  color: 'white',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  px: 2.5,
                  py: 1,
                  borderRadius: 1,
                  textTransform: 'none',
                  whiteSpace: 'nowrap',
                }}
              >
                988 Crisis Line
              </Button>

              {/* Mobile hamburger */}
              <IconButton
                sx={{ display: { xs: 'flex', sm: 'none' }, color: '#1b2a4a', ml: 0.5 }}
                onClick={() => setDrawerOpen(true)}
              >
                <MenuIcon />
              </IconButton>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{ sx: { width: { xs: '100vw', sm: 420 }, bgcolor: 'white' } }}
      >
        {/* Header — logo + close button */}
        <Box sx={{
          px: 2.5, py: 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          bgcolor: 'white',
          borderBottom: '1px solid #e2e6f0',
        }}>
          <Box
            component="img"
            src="https://dvs-virginia-ux-prototype.vercel.app/src/assets/logo/dvs-logo-full-color.png"
            alt="DVS"
            sx={{ height: 44 }}
          />
          <Button
            onClick={() => setDrawerOpen(false)}
            disableRipple
            startIcon={<CloseIcon sx={{ fontSize: 16 }} />}
            sx={{
              bgcolor: '#1b2a4a',
              color: 'white',
              borderRadius: '999px',
              px: 2.5,
              py: 0.75,
              fontSize: '0.9rem',
              fontWeight: 600,
              textTransform: 'none',
              '&:hover': { bgcolor: '#1b2a4a' },
            }}
          >
            Close
          </Button>
        </Box>

        {/* Display Preferences row */}
        <Box>
          <Box
            onClick={() => setDisplayPrefsOpen(!displayPrefsOpen)}
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              px: 2.5,
              py: 1.75,
              bgcolor: '#f4f6f9',
              borderBottom: displayPrefsOpen ? '2px solid #f5a623' : '1px solid #e2e6f0', // 👈 gold border when open
              cursor: 'pointer',
              '&:hover': { bgcolor: '#eaecf2' },
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Box sx={{ display: 'flex', alignItems: 'baseline' }}>
                <Typography sx={{ fontSize: '0.8rem', fontWeight: 500, color: '#1b2a4a' }}>a</Typography>
                <Typography sx={{ fontSize: '1.1rem', fontWeight: 700, color: '#1b2a4a' }}>A</Typography>
              </Box>
              <Typography sx={{ fontSize: '0.95rem', fontWeight: 500, color: '#1b2a4a' }}>
                Display Preferences
              </Typography>
            </Box>
            {displayPrefsOpen
              ? <ExpandLessIcon sx={{ color: '#6b7589', fontSize: 20 }} />
              : <ExpandMoreIcon sx={{ color: '#6b7589', fontSize: 20 }} />
            }
          </Box>

          {/* Expanded panel */}
          <Collapse in={displayPrefsOpen}>
            <Box sx={{ px: 2.5, py: 2.5, bgcolor: '#f4f6f9', borderBottom: '1px solid #e2e6f0' }}>

              {/* Text size */}
              <Typography sx={{ fontSize: '0.82rem', fontWeight: 600, color: '#4a5568', mb: 1.5 }}>
                Text size
              </Typography>
              <Box sx={{ display: 'flex', gap: 1, mb: 3 }}>
                {[
                  { label: 'a', value: 'small' as const, fontSize: '0.85rem' },
                  { label: 'A', value: 'medium' as const, fontSize: '1rem' },
                  { label: 'A', value: 'large' as const, fontSize: '1.2rem' },
                ].map((opt) => (
                  <Box
                    key={opt.value}
                    onClick={() => setTextSize(opt.value)}
                    sx={{
                      flex: 1,
                      py: 1.25,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      border: '1.5px solid',
                      borderColor: textSize === opt.value ? 'transparent' : '#c8cedd',
                      borderRadius: 1,
                      bgcolor: textSize === opt.value ? '#1b2a4a' : 'white',
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: opt.fontSize,
                        fontWeight: 700,
                        color: textSize === opt.value ? 'white' : '#1b2a4a',
                      }}
                    >
                      {opt.label}
                    </Typography>
                  </Box>
                ))}
              </Box>

              {/* Color theme */}
              <Typography sx={{ fontSize: '0.82rem', fontWeight: 600, color: '#4a5568', mb: 1.5 }}>
                Color theme
              </Typography>
              <Box sx={{ display: 'flex', gap: 1.5 }}>
                <ThemeCircle colors={['#2d4a7a', '#c8102e']} value="blue" />
                <ThemeCircle colors={['#7a2d2d', '#e05a2b']} value="red" />
                <ThemeCircle colors={['#1b2a4a', '#f5a623']} value="yellow" />
              </Box>

            </Box>
          </Collapse>
        </Box>

        {/* Nav links */}
        <List sx={{ pt: 0 }}>
          {navLinks.map((link) => (
            <Box key={link.label}>
              <ListItem
                component="button"
                onClick={() => {
                  if (link.children) setMobileExpanded(mobileExpanded === link.label ? null : link.label);
                }}
                sx={{
                  py: 2, px: 2.5,
                  width: '100%',
                  background: 'none',
                  border: 'none',
                  textAlign: 'left',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  '&:hover': { bgcolor: '#f4f6f9' },
                }}
              >
                <ListItemText
                  primary={link.label}
                  primaryTypographyProps={{
                    fontWeight: 700,
                    fontSize: '1rem',
                    color: '#1b2a4a',
                  }}
                />
                {link.children && (
                  mobileExpanded === link.label
                    ? <ExpandLessIcon sx={{ color: '#1b2a4a', fontSize: 20 }} />
                    : <ExpandMoreIcon sx={{ color: '#1b2a4a', fontSize: 20 }} />
                )}
              </ListItem>

              {link.children && (
                <Collapse in={mobileExpanded === link.label}>
                  {link.children.map((child) => (
                    <ListItem
                      key={child.label}
                      sx={{ pl: 4, py: 1.25, '&:hover': { bgcolor: '#f4f6f9' } }}
                    >
                      <ListItemText
                        primary={child.label}
                        primaryTypographyProps={{ fontSize: '0.9rem', color: '#4a5568' }}
                      />
                    </ListItem>
                  ))}
                </Collapse>
              )}

              <Divider sx={{ borderColor: '#e2e6f0' }} />
            </Box>
          ))}

          {/* Find a DVS Office */}
          <ListItem sx={{
            py: 2, px: 2.5,
            '&:hover': { bgcolor: '#f4f6f9' },
            cursor: 'pointer',
          }}>
            <LocationOnIcon sx={{ mr: 1.5, color: '#6b7589', fontSize: 20 }} />
            <ListItemText
              primary="Find a DVS Office"
              primaryTypographyProps={{ fontSize: '0.95rem', color: '#4a5568' }}
            />
          </ListItem>

          <Divider sx={{ borderColor: '#e2e6f0' }} />

          {/* My Account */}
          <ListItem sx={{
            py: 2, px: 2.5,
            '&:hover': { bgcolor: '#f4f6f9' },
            cursor: 'pointer',
          }}>
            <AccountCircleIcon sx={{ mr: 1.5, color: '#6b7589', fontSize: 20 }} />
            <ListItemText
              primary="My Account"
              primaryTypographyProps={{ fontSize: '0.95rem', color: '#4a5568' }}
            />
          </ListItem>

          <Divider sx={{ borderColor: '#e2e6f0' }} />
        </List>

        {/* 988 Crisis button at bottom */}
        <Box sx={{ p: 2.5, mt: 'auto' }}>
          <Button
            fullWidth
            variant="contained"
            href="tel:988"
            startIcon={<PhoneIcon />}
            disableRipple
            sx={{
              bgcolor: '#a01c2e',
              py: 1.5,
              textTransform: 'none',
              fontSize: '1rem',
              fontWeight: 600,
              borderRadius: 1,
              '&:hover': { bgcolor: '#a01c2e' },
            }}
          >
            988 Crisis Line
          </Button>
        </Box>
      </Drawer>
    </>
  );
}