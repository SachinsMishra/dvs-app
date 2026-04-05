import React from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import PlayCircleOutlineIcon from '@mui/icons-material/PlayCircleOutline';
import EventIcon from '@mui/icons-material/Event';
import HandshakeIcon from '@mui/icons-material/Handshake';
import EmojiPeopleIcon from '@mui/icons-material/EmojiPeople';

export default function ConnectWithDVS() {
  return (
    <Box sx={{ bgcolor: '#f8f9fa', py: { xs: 5, md: 7 }, borderTop: '1px solid #e2e6f0' }}>
      <Container maxWidth="xl">
        <Typography
          variant="h2"
          sx={{
            mb: 4,
            fontSize: { xs: '1.4rem', md: '1.75rem' },
            pb: 1.5,
            borderBottom: '3px solid #C8102E',
            display: 'inline-block',
          }}
        >
          Connect with DVS
        </Typography>

        <Grid container spacing={3}>
          {/* YouTube video embed */}
          <Grid item xs={12} md={6} lg={5}>
            <Box
              sx={{
                position: 'relative',
                borderRadius: 2,
                overflow: 'hidden',
                boxShadow: '0 4px 20px rgba(0,0,0,0.12)',
                aspectRatio: '16/9',
                bgcolor: '#000',
              }}
            >
              <Box
                component="img"
                src="https://img.youtube.com/vi/pPYDvFsOjDg/maxresdefault.jpg"
                alt="Dean Davis — The Virginia Veterans Network"
                sx={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.85 }}
              />
              <Box
                sx={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  '&:hover .play-icon': { color: '#C8102E', transform: 'scale(1.1)' },
                }}
                component="a"
                href="https://www.youtube.com/watch?v=pPYDvFsOjDg"
                target="_blank"
                rel="noopener noreferrer"
              >
                <PlayCircleOutlineIcon
                  className="play-icon"
                  sx={{
                    fontSize: 72,
                    color: 'white',
                    transition: 'all 0.2s',
                    filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.5))',
                  }}
                />
              </Box>
              <Box
                className='hero hero--compact'
                sx={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  background: 'linear-gradient(transparent, rgba(0,0,0,0.75))',
                  p: 2,
                }}
              >
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)', display: 'block', mb: 0.3 }}>
                  Featured Video
                </Typography>
                <Typography className='hero__title' sx={{ color: 'white', fontWeight: 600, fontSize: '0.95rem' }}>
                  Dean Davis — The Virginia Veterans Network
                </Typography>
              </Box>
            </Box>
            <Box sx={{ mt: 2 }}>
              <Button
                component="a"
                href="#"
                endIcon={<ArrowForwardIcon />}
                sx={{ color: '#00338D', fontWeight: 600, p: 0, fontSize: '0.9rem', '&:hover': { color: '#C8102E' } }}
              >
                Read more veteran stories
              </Button>
            </Box>
          </Grid>

          {/* Right column: events + partners + ambassador */}
          <Grid item xs={12} md={6} lg={7}>
            <Grid container spacing={2.5} sx={{ height: '100%' }}>
              {/* Upcoming Events */}
              <Grid item xs={12}>
                <Card
                  sx={{
                    border: '1px solid #e2e6f0',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
                    borderRadius: 2,
                  }}
                >
                  <CardContent sx={{ p: 3 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
                      <EventIcon sx={{ color: '#00338D', fontSize: 24 }} />
                      <Typography variant="h3" sx={{ fontSize: '1.1rem', fontWeight: 600 }}>
                        Upcoming Events
                      </Typography>
                    </Box>
                    <Typography variant="body2" sx={{ color: '#4a5568', mb: 2, lineHeight: 1.65 }}>
                      DVS hosts workshops, hiring fairs, and wellness programs across Virginia to
                      connect veterans with the resources and community they deserve.
                    </Typography>
                    <Button
                      component="a"
                      href="#"
                      endIcon={<ArrowForwardIcon sx={{ fontSize: 16 }} />}
                      sx={{
                        color: '#00338D',
                        fontWeight: 600,
                        fontSize: '0.875rem',
                        p: 0,
                        '&:hover': { color: '#C8102E' },
                      }}
                    >
                      View all events
                    </Button>
                  </CardContent>
                </Card>
              </Grid>

              {/* Partner + Ambassador side by side */}
              <Grid item xs={12} sm={6}>
                <Card
                  sx={{
                    border: '1px solid #e2e6f0',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
                    borderRadius: 2,
                    height: '100%',
                  }}
                >
                  <CardContent sx={{ p: 3, display: 'flex', flexDirection: 'column', height: '100%' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
                      <HandshakeIcon sx={{ color: '#00338D', fontSize: 24 }} />
                      <Typography variant="h3" sx={{ fontSize: '1.05rem', fontWeight: 600 }}>
                        Become a VVN Partner
                      </Typography>
                    </Box>
                    <Typography variant="body2" sx={{ color: '#4a5568', mb: 2.5, lineHeight: 1.6, flex: 1 }}>
                      Join organizations committed to connecting Virginia&apos;s veterans to the
                      services they&apos;ve earned.
                    </Typography>
                    <Button
                      component="a"
                      href="#"
                      endIcon={<ArrowForwardIcon sx={{ fontSize: 16 }} />}
                      sx={{
                        color: '#00338D',
                        fontWeight: 600,
                        fontSize: '0.875rem',
                        p: 0,
                        alignSelf: 'flex-start',
                        '&:hover': { color: '#C8102E' },
                      }}
                    >
                      Learn about partnering
                    </Button>
                  </CardContent>
                </Card>
              </Grid>

              <Grid item xs={12} sm={6}>
                <Card
                  sx={{
                    border: '1px solid #e2e6f0',
                    bgcolor: '#00338D',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
                    borderRadius: 2,
                    height: '100%',
                  }}
                >
                  <CardContent sx={{ p: 3, display: 'flex', flexDirection: 'column', height: '100%' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
                      <EmojiPeopleIcon sx={{ color: 'rgba(255,255,255,0.9)', fontSize: 24 }} />
                      <Typography variant="h3" sx={{ fontSize: '1.05rem', fontWeight: 600, color: 'white' }}>
                        Become a VVN Ambassador
                      </Typography>
                    </Box>
                    <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.85)', mb: 2.5, lineHeight: 1.6, flex: 1 }}>
                      Help fellow veterans discover the benefits and services they&apos;ve earned.
                    </Typography>
                    <Button
                      component="a"
                      href="#"
                      variant="contained"
                      sx={{
                        alignSelf: 'flex-start',
                        bgcolor: '#C8102E',
                        color: 'white',
                        fontSize: '0.875rem',
                        px: 2,
                        '&:hover': { bgcolor: '#a00d26' },
                      }}
                    >
                      Apply Now
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
