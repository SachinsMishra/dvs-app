'use client';
import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Collapse from '@mui/material/Collapse';
import Button from '@mui/material/Button';
import LockIcon from '@mui/icons-material/Lock';

export default function GovBanner() {
  const [open, setOpen] = useState(false);

  return (
    <Box>
      <Box sx={{ bgcolor: '#1b2a4a', color: '#fff' }}>
        <Container maxWidth="xl">
          {/* Top bar */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1.5,
              py: 0.75,
              cursor: 'pointer',
              flexWrap: 'wrap',
            }}
            onClick={() => setOpen(!open)}
          >
            {/* Logo */}
            <Box
              component="img"
              src="https://dvs-virginia-ux-prototype.vercel.app/src/assets/logo/bbar_logos-white.svg"
              alt="Virginia"
              sx={{ height: 22, objectFit: 'contain', flexShrink: 0 }}
            />

            {/* Text block — stacked vertically */}
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.1 }}>
              <Typography
                component="span"
                sx={{ fontSize: { xs: '0.78rem', md: '0.88rem' }, color: '#e0e6f0' }}
              >
                An Official Website of the Commonwealth of Virginia
              </Typography>
              <Typography
                component="span"
                sx={{
                  fontSize: { xs: '0.78rem', md: '0.88rem' },
                  color: '#90caf9',
                  textDecoration: 'underline',
                }}
              >
                Here&apos;s how you know ›
              </Typography>
            </Box>
          </Box>
        </Container>
        {/* Expanded panel */}
        <Collapse in={open}>
          <Box
            sx={{
              bgcolor: '#fff',
              color: '#000',
              px: { xs: 2, sm: 6, md: 12 },
              py: 3,
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
              gap: 4,
            }}
          >
            <Box sx={{ display: 'flex', flexDirection: 'Column' }}>
              <Typography sx={{ fontWeight: 700, fontSize: '0.9rem', mb: 0.5 }}>
                The Virginia Cardinal Logo
              </Typography>
              {/* Left — Cardinal Logo info */}
              <Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-start' }}>
                <Box
                  sx={{
                    width: 65,
                    height: 50,
                    bgcolor: '#1b2a4a',
                    borderRadius: 1,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    p: 1,
                  }}
                >
                  <Box
                    component="img"
                    src="https://dvs-virginia-ux-prototype.vercel.app/src/assets/logo/bbar_logos-white.svg"
                    alt="VA Logo"
                    sx={{ width: '100%', objectFit: 'contain' }}
                  />
                </Box>
                <Box>
                  <Typography sx={{ fontSize: '0.85rem', color: '#333', lineHeight: 1.5 }}>
                    Commonwealth of Virginia websites include the Virginia{' '}
                    <strong>&quot;Cardinal&quot; logo</strong> in the top left.
                  </Typography>
                </Box>
              </Box>
            </Box>

            {/* Right — HTTPS info */}
            <Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-start' }}>
              <Box>
                <Typography sx={{ fontWeight: 700, fontSize: '0.9rem', mb: 0.5 }}>
                  Secure websites use HTTPS
                </Typography>
                <Typography sx={{ fontSize: '0.85rem', color: '#333', lineHeight: 1.5 }}>
                  A <strong>lock</strong> (🔒) or <strong>https://</strong> means you&apos;ve safely
                  connected. Share sensitive information only on official, secure websites.
                </Typography>
              </Box>
            </Box>
          </Box>

          {/* Close button */}
          <Box sx={{ bgcolor: '#fff', display: 'flex', justifyContent: 'center', pb: 3 }}>
            <Button
              onClick={() => setOpen(false)}
              sx={{
                bgcolor: '#a01c2e',
                color: '#fff',
                borderRadius: '999px',
                px: 4,
                py: 0.75,
                fontSize: '0.9rem',
                fontWeight: 600,
                textTransform: 'none',
                '&:hover': { bgcolor: '#7d1522' },
              }}
            >
              ✕ Close
            </Button>
          </Box>
        </Collapse>
      </Box>
    </Box>
  );
}