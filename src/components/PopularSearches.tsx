import React from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import SearchIcon from '@mui/icons-material/Search';

const searches = [
  'Check my claim status',
  'File a PACT Act claim',
  'Veterans & Widow\'s Pension',
  'Appeal a VA decision',
  'Caregiver & dependent benefits',
  'Survivors & burial benefits',
  'Navigating VA healthcare',
  'Behavioral health resources',
];

export default function PopularSearches() {
  return (
    <Box sx={{ bgcolor: '#f0f4fa', py: { xs: 4, md: 6 }, borderTop: '1px solid #e2e6f0', borderBottom: '1px solid #e2e6f0' }}>
      <Container maxWidth="xl">
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2.5 }}>
          <SearchIcon sx={{ color: '#6b7589', fontSize: 20 }} />
          <Typography
            variant="h2"
            sx={{ fontSize: { xs: '1.2rem', md: '1.4rem' } }}
          >
            Popular Searches
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
          {searches.map((term, i) => (
            <Chip
              key={i}
              label={term}
              component="a"
              href="#"
              clickable
              sx={{
                bgcolor: 'white',
                border: '1px solid #c8cedd',
                color: '#00338D',
                fontFamily: '"Source Sans 3", sans-serif',
                fontWeight: 500,
                fontSize: '0.875rem',
                borderRadius: '4px',
                height: 36,
                '&:hover': {
                  bgcolor: '#00338D',
                  color: 'white',
                  borderColor: '#00338D',
                },
                transition: 'all 0.15s',
              }}
            />
          ))}
        </Box>
      </Container>
    </Box>
  );
}
