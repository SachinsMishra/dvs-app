import React from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Link from '@mui/material/Link';
import Divider from '@mui/material/Divider';
import Button from '@mui/material/Button';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import HomeIcon from '@mui/icons-material/Home';
import ShieldIcon from '@mui/icons-material/Shield';
import ExploreIcon from '@mui/icons-material/Explore';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import PersonIcon from '@mui/icons-material/Person';

const quickLinks = [
  'VVN Web Policy',
  'Feedback',
  'FAQ',
];

const mobileNavLinks = [
  { label: 'Home', icon: <HomeIcon sx={{ fontSize: 22 }} /> },
  { label: 'Benefits', icon: <ShieldIcon sx={{ fontSize: 22 }} /> },
  { label: 'Navigator', icon: <ExploreIcon sx={{ fontSize: 22 }} /> },
  { label: 'Services', icon: <MoreVertIcon sx={{ fontSize: 22 }} /> },
  { label: 'Account', icon: <PersonIcon sx={{ fontSize: 22 }} /> },
];

export default function Footer() {
  return (
    <>
      {/* Crisis Banner */}
      <Box sx={{ bgcolor: 'var(--color-accent)', color: 'white', py: 1.5 }}>
        <Container maxWidth="xl">
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              gap: 2,
              flexWrap: 'wrap',
              width: '100%',
            }}
          >
            <PhoneIcon sx={{ fontSize: 45 }} />
            <Typography sx={{ fontWeight: 800, fontSize: '1.3rem' }}>
              Need Help?
            </Typography>
            <Typography sx={{ fontSize: '1.3rem', fontWeight: 'bold' }}>
              Call The Suicide &amp; Crisis Lifeline, Dial{' '}
              <Link href="tel:988,1" sx={{ color: 'white', fontWeight: 700, textDecoration: 'underline' }}>
                988
              </Link>
            </Typography>
          </Box>
        </Container>
      </Box>

      {/* Main footer */}
      <Box component="footer" sx={{ bgcolor: 'white', color: 'white', pt: { xs: 6, md: 7 }, pb: 4 }}>
        <Container maxWidth="xl">
          <Grid container spacing={4} sx={{ mb: 4 }}>
            {/* Logo + org */}
            <Grid item xs={12} md={4}>
              {/* <Box
                component="img"
                src="https://dvs-virginia-ux-prototype.vercel.app/src/assets/logo/dvs-logo-full-color.png"
                alt="Virginia Department of Veterans Services"
                sx={{
                  height: 52,
                  filter: 'brightness(0) invert(1)',
                  mb: 2,
                  display: 'block',
                }}
                onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              /> */}
              {/* Virginia is for Veterans logo */}
              <Box
                component="img"
                src="https://dvs-virginia-ux-prototype.vercel.app/src/assets/logo/virginia-for-veterans-color.png"
                alt="Virginia Is For Veterans"
                sx={{ height: 150, mb: 2, display: 'block' }}
                onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
            </Grid>

            {/* Contact Us */}
            <Grid item xs={12} sm={6} md={4}>
              <Typography className='footer-section-heading' variant="h4" sx={{
                fontSize: 'var(--text-xl)',
                fontWeight: 'var(--font-bold)',
                color: 'var(--color-link)',
                marginBottom: 'var(--space-5)',
              }}>
                Contact Us
              </Typography>
              <Typography variant="body2" sx={{ color: 'black', lineHeight: 1.8, fontSize: '0.9rem', }}>
                Virginia Department of Veterans Services<br />
                Commissioner John Maxwell<br />
                101 N. 14th Street<br />
                Richmond, VA 23219
              </Typography>
              <Box sx={{ marginLeft: '-20px', mt: 1.5, display: 'flex', flexDirection: 'column', gap: 0.5, fontSize: 500 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <EmailIcon sx={{ fontSize: 10, color: 'rgba(255,255,255,0.6)' }} />
                  <Link href="mailto:info@dvs.virginia.gov" sx={{ color: '#90caf9', fontSize: '0.9rem', }}>
                    info@dvs.virginia.gov
                  </Link>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <PhoneIcon sx={{ fontSize: 10, color: 'rgba(255,255,255,0.6)' }} />
                  <Link href="tel:18047860286" sx={{ color: '#90caf9', fontSize: '0.9rem', }}>
                    (804) 786-0286
                  </Link>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <PhoneIcon sx={{ fontSize: 10, color: 'rgba(255,255,255,0.6)' }} />
                  <Link href="tel:18448387838" sx={{ color: '#90caf9', fontSize: '0.9rem', }}>
                    844-VDVS-VET (844-838-7838)
                  </Link>
                </Box>
              </Box>
            </Grid>

            {/* Quick Links */}
            <Grid item xs={12} sm={6} md={4}>
              <Typography variant="h4" sx={{
                fontSize: 'var(--text-xl)',
                fontWeight: 'var(--font-bold)',
                color: 'var(--color-link)',
                marginBottom: 'var(--space-5)',
              }}>
                Quick Links
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.75 }}>
                {quickLinks.map((link) => (
                  <Link
                    key={link}
                    href="#"
                    sx={{
                      color: 'rgba(255,255,255,0.75)',
                      fontSize: '0.9rem',
                      textDecoration: 'none',
                      '&:hover': { textDecoration: 'underline' },
                    }}
                  >
                    {link}
                  </Link>
                ))}
              </Box>
            </Grid>
          </Grid>

          <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', mb: 2 }} />


        </Container>
        {/* Bottom bar */}
        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 1,
            width: '100%',
            height: '50px',
            position: 'absolute',
            background: 'var(--color-surface-alt)',
            borderTop: '1px solid #f7c0c0'
          }}
        >
          <Typography variant="caption" sx={{ color: "#af9797", fontSize: '12px' }}>
            Virginia Department Of Veterans Services
          </Typography>
          {/* <Link
              href="#"
              sx={{ color: 'rgba(255, 254, 254, 0.6)', fontSize: '1rem', }}
            >
              Feedback
            </Link> */}
        </Box>
        {/* Mobile sticky bottom nav */}
        <Box
          sx={{
            display: { xs: 'flex', md: 'none' },
            position: 'fixed',
            bottom: 0,
            left: 0,
            right: 0,
            bgcolor: 'white',
            borderTop: '1px solid #e2e6f0',
            zIndex: 1200,
            boxShadow: '0 -2px 12px rgba(0,0,0,0.1)',
          }}
        >
          {mobileNavLinks.map(({ label, icon }) => (  // 👈 destructure icon
            <Button
              key={label}
              component="a"
              href="#"
              sx={{
                flex: 1,
                py: 1.25,
                fontSize: '0.72rem',
                fontWeight: 500,
                color: '#4a5568',
                borderRadius: 0,
                minWidth: 0,
                flexDirection: 'column',  // 👈 stacks icon above label
                gap: 0.5,                 // 👈 small gap between icon and text
                '&:hover': { bgcolor: '#f0f4fa', color: '#00338D' },
              }}
            >
              {icon}   {/* 👈 render icon */}
              {label}
            </Button>
          ))}
        </Box>
      </Box>
    </>
  );
}
