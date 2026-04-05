// app/page.tsx
"use client";

import { Box, Container, Grid } from "@mui/material";
import FeatureCard from "@/components/FeatureCard";

import EventIcon from "@mui/icons-material/Event";
import GroupIcon from "@mui/icons-material/Group";
import WorkIcon from "@mui/icons-material/Work";
import ExploreIcon from "@mui/icons-material/Explore";

export default function QuickAccess() {
  const cards = [
    {
      title: "Book a benefits appointment",
      description:
        "Schedule time with a counselor to file for disability compensation or get claim help.",
      buttonText: "Book an Appointment",
      icon: <EventIcon />
    },
    {
      title: "Refer a veteran",
      description:
        "Know a veteran who needs help? Connect them with services and support.",
      buttonText: "Refer a Veteran",
      icon: <GroupIcon />
    },
    {
      title: "Employment & Transition",
      description:
        "Career coaching, job placement, and transition support for veterans.",
      buttonText: "Find Employment Help",
      icon: <WorkIcon />
    },
    {
      title: "Virginia Navigator",
      description:
        "Find housing, utilities, and community resources near you.",
      buttonText: "Explore Navigator",
      icon: <ExploreIcon />
    }
  ];

  return (
    <Box sx={{ paddingBottom: { xs: '10px', md: '50px' }, mt: { xs: -12, md: -12 }, position: "relative", zIndex: 2 }}>
      <Container>
        <Grid container spacing={3} alignItems={{ xs: "flex-start", md: "stretch" }} >
          {cards.map((card, index) => (
            <Grid
              item
              xs={12}
              sm={6}
              md={3}
              key={index}
              sx={{ display: "flex" }}  // 👈 add this so cards stretch equally
            >
              <FeatureCard {...card} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}