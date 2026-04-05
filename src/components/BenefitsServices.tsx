import React from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Link from '@mui/material/Link';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import WorkIcon from '@mui/icons-material/Work';
import SchoolIcon from '@mui/icons-material/School';
import FamilyRestroomIcon from '@mui/icons-material/FamilyRestroom';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import HomeIcon from '@mui/icons-material/Home';
import MapIcon from '@mui/icons-material/Map';
import MilitaryTechIcon from '@mui/icons-material/MilitaryTech';
import ChurchIcon from '@mui/icons-material/Church';

const services = [
  {
    icon: <VerifiedUserIcon sx={{ fontSize: 24, color: '#00338D' }} />,
    title: 'Benefits & Claims',
    description: 'File for disability compensation, access pension benefits, and get help navigating your VA claim from start to finish.',
    cta: 'Apply for disability benefits',
    href: '#',
  },
  {
    icon: <WorkIcon sx={{ fontSize: 24, color: '#00338D' }} />,
    title: 'Employment Services',
    description: 'Career coaching, job placement, resume help, and employer connections built around your military experience.',
    cta: 'Find employment help',
    href: '#',
  },
  {
    icon: <SchoolIcon sx={{ fontSize: 24, color: '#00338D' }} />,
    title: 'Education & Training',
    description: 'GI Bill guidance, tuition waivers, and training programs for veterans and eligible dependents across Virginia.',
    cta: 'Explore education options',
    href: '#',
  },
  {
    icon: <FamilyRestroomIcon sx={{ fontSize: 24, color: '#00338D' }} />,
    title: 'Family & Survivors Support',
    description: 'Services for military families, surviving spouses, and caregivers — including counseling and financial assistance.',
    cta: 'Get family support',
    href: '#',
  },
  {
    icon: <LocalHospitalIcon sx={{ fontSize: 24, color: '#00338D' }} />,
    title: 'Healthcare & Behavioral Health',
    description: 'Mental health counseling, crisis support, veterans care centers, and long-term care across the Commonwealth.',
    cta: 'Find care and mental health support',
    href: '#',
  },
  {
    icon: <HomeIcon sx={{ fontSize: 24, color: '#00338D' }} />,
    title: 'Homelessness & Housing Support',
    description: 'Emergency shelter, transitional housing, and community resources for veterans facing housing instability.',
    cta: 'Find housing support',
    href: '#',
  },
  {
    icon: <MapIcon sx={{ fontSize: 24, color: '#00338D' }} />,
    title: 'Virginia Navigator',
    description: 'Community resources for housing, utilities, transportation, and financial assistance across Virginia.',
    cta: 'Find local resources',
    href: '#',
  },
  {
    icon: <MilitaryTechIcon sx={{ fontSize: 24, color: '#00338D' }} />,
    title: 'Military Transition',
    description: 'Career development, financial readiness, and comprehensive support for transitioning service members.',
    cta: 'Start your transition',
    href: '#',
  },
  {
    icon: <ChurchIcon sx={{ fontSize: 24, color: '#00338D' }} />,
    title: 'Cemeteries & Memorials',
    description: 'State veterans cemeteries and memorial services honoring those who served in Virginia.',
    cta: 'Explore cemetery services',
    href: '#',
  },
];

export default function BenefitsServices() {
  return (
    <Box sx={{ bgcolor: 'white', py: { xs: 5, md: 7 } }}>
      <Container maxWidth="xl">
        <Typography
          variant="h2"
          className="section-title-underline"
          sx={{ mb: 4, fontSize: { xs: '1.4rem', md: '1.75rem' } }}
        >
          Benefits &amp; Services
        </Typography>

        <Grid container spacing={2.5}>
          {services.map((service, i) => (
            <Grid item xs={12} sm={6} lg={4} key={i}>
              <Card
                className="benefit-card"
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  border: '1px solid #e2e6f0',
                  borderRadius: 2,
                  boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
                  transition: 'all 0.2s',
                  '&:hover': {
                    borderLeftColor: '#00338D',
                    borderLeftWidth: '3px',
                    boxShadow: '0 4px 16px rgba(0,51,141,0.1)',
                  },
                }}
              >
                <CardContent sx={{ p: 3, flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
                    {service.icon}
                    <Typography variant="h3" sx={{ fontSize: '1rem', fontWeight: 600 }}>
                      {service.title}
                    </Typography>
                  </Box>
                  <Typography variant="body2" sx={{ color: '#4a5568', lineHeight: 1.65, mb: 2.5, flex: 1 }}>
                    {service.description}
                  </Typography>
                  <Link
                    href={service.href}
                    sx={{
                      color: '#00338D',
                      fontFamily: '"Source Sans 3", sans-serif',
                      fontWeight: 600,
                      fontSize: '0.875rem',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 0.5,
                      textDecoration: 'none',
                      '&:hover': { color: '#C8102E', textDecoration: 'underline' },
                    }}
                  >
                    {service.cta}
                    <ArrowForwardIcon sx={{ fontSize: 16 }} />
                  </Link>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
