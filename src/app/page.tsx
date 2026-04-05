'use client';
import GovBanner from '@/components/GovBanner';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import QuickAccess from '@/components/QuickAccess';
import WhatBringsYouHere from '@/components/WhatBringsYouHere';
import BenefitsServices from '@/components/BenefitsServices';
import PopularSearches from '@/components/PopularSearches';
import ConnectWithDVS from '@/components/ConnectWithDVS';
import Footer from '@/components/Footer';
import Box from '@mui/material/Box';

export default function HomePage() {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        // Bottom padding on mobile for sticky nav bar
        pb: { xs: '56px', md: 0 },
      }}
    >
      <GovBanner />
      <Header />
      <Box component="main" id="main" sx={{ flex: 1 }}>
        <HeroSection />
        <QuickAccess />
        {/* <WhatBringsYouHere />
        <BenefitsServices />
        <PopularSearches />
        <ConnectWithDVS /> */}
      </Box>
      <Footer />
    </Box>
  );
}
