import React from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

const stats = [
  { value: '678,000+', label: 'Veterans Served' },
  { value: '30+', label: 'Offices Statewide' },
  { value: 'Since 1946', label: '' },
];

export default function HeroSection() {
  return (
    <Box
      sx={{
        bgcolor: '#1b2a4a',
        color: 'white',
        py: { xs: 8, md: 12 },
        pb: { xs: 12, md: 16 },
        textAlign: 'center',
      }}
    >
      <Container maxWidth="md">

        {/* Title */}
        <Typography
          variant="h1"
          sx={{
            color: 'white',
            fontSize: { xs: '2.4rem', sm: '3rem', md: '4rem' },
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: '-0.02em',
            mb: 2,
          }}
        >
          Virginia Veterans Network
        </Typography>

        {/* Yellow underline accent */}
        <Box
          sx={{
            width: 60,
            height: 6,
            bgcolor: '#f5a623',
            borderRadius: 2,
            mx: 'auto',
            mb: 4,
          }}
        />

        {/* Subtitle */}
        <Typography
          sx={{
            color: 'rgba(255,255,255,0.92)',
            fontSize: { xs: '1.1rem', md: '1.4rem' },
            fontWeight: 600,
            lineHeight: 1.5,
            mb: 5,
            maxWidth: 620,
            mx: 'auto',
          }}
        >
          Your gateway to benefits, services, and support across the Commonwealth.
        </Typography>

        {/* Stats — inline with | separators */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'row', sm: 'row' },  // 👈 column on mobile
            justifyContent: 'center',
            alignItems: 'center',
            gap: { xs: 1.5, sm: 0 },
          }}
        >
          {stats.map((stat, i) => (
            <React.Fragment key={i}>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'baseline',
                  gap: 0.75,
                  px: { xs: 1.5, md: 3 },
                }}
              >
                <Typography
                  sx={{
                    fontSize: { xs: '1.2rem', md: '1.4rem' },
                    fontWeight: 800,
                    color: 'white',
                  }}
                >
                  {stat.value}
                </Typography>
                {stat.label && (
                  <Typography
                    sx={{
                      fontSize: { xs: '0.82rem', md: '0.9rem' },
                      color: 'rgba(255,255,255,0.75)',
                      fontWeight: 400,
                    }}
                  >
                    {stat.label}
                  </Typography>
                )}
              </Box>

              {/* Divider — show on ALL sizes now */}
              {i < stats.length - 1 && (
                <Box
                  sx={{
                    width: { xs: '5px', sm: '5px' },   // 👈 horizontal line on mobile
                    height: { xs: '20px', sm: '15px' },  // 👈 vertical line on desktop
                    bgcolor: '#f5a623',
                    borderRadius: 2,
                    display: 'block',                    // 👈 always show
                  }}
                />
              )}
            </React.Fragment>
          ))}
        </Box>

      </Container>
    </Box>
  );
}