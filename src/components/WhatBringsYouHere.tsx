import React from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import ButtonBase from '@mui/material/ButtonBase';
import MilitaryTechIcon from '@mui/icons-material/MilitaryTech';
import AccessibilityNewIcon from '@mui/icons-material/AccessibilityNew';
import WorkOutlineIcon from '@mui/icons-material/WorkOutline';
import HomeIcon from '@mui/icons-material/Home';

const personas = [
  {
    icon: <MilitaryTechIcon sx={{ fontSize: 36, color: '#00338D' }} />,
    label: 'I recently left\nthe military',
    href: '#',
  },
  {
    icon: <AccessibilityNewIcon sx={{ fontSize: 36, color: '#00338D' }} />,
    label: 'I have a service-\nconnected disability',
    href: '#',
  },
  {
    icon: <WorkOutlineIcon sx={{ fontSize: 36, color: '#00338D' }} />,
    label: 'I need help\nfinding a job',
    href: '#',
  },
  {
    icon: <HomeIcon sx={{ fontSize: 36, color: '#00338D' }} />,
    label: 'I need housing or\nemergency help',
    href: '#',
  },
];

export default function WhatBringsYouHere() {
  return (
    <Box sx={{ bgcolor: '#f0f4fa', py: { xs: 5, md: 7 } }}>
      <Container maxWidth="xl">
        <Typography
          variant="h2"
          className="section-title-underline"
          sx={{ mb: 4, fontSize: { xs: '1.4rem', md: '1.75rem' } }}
        >
          What brings you here today?
        </Typography>

        <Grid container spacing={2}>
          {personas.map((p, i) => (
            <Grid item xs={6} sm={6} md={3} key={i}>
              <ButtonBase
                component="a"
                href={p.href}
                sx={{
                  width: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 1.5,
                  p: { xs: 2.5, md: 3.5 },
                  bgcolor: 'white',
                  border: '2px solid #e2e6f0',
                  borderRadius: 2,
                  textAlign: 'center',
                  textDecoration: 'none',
                  transition: 'all 0.2s',
                  '&:hover': {
                    borderColor: '#00338D',
                    bgcolor: '#eef2f9',
                    boxShadow: '0 4px 16px rgba(0,51,141,0.12)',
                    transform: 'translateY(-2px)',
                  },
                }}
              >
                {p.icon}
                <Typography
                  sx={{
                    fontFamily: '"Source Sans 3", sans-serif',
                    fontWeight: 600,
                    color: '#1a1a2e',
                    fontSize: { xs: '0.875rem', md: '1rem' },
                    lineHeight: 1.35,
                    whiteSpace: 'pre-line',
                  }}
                >
                  {p.label}
                </Typography>
              </ButtonBase>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
