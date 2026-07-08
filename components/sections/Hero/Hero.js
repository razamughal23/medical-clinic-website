'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Box, Container, Grid, Typography, Button, Stack, Chip, Paper, Avatar } from '@mui/material';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import PhoneIcon from '@mui/icons-material/Phone';
import VerifiedIcon from '@mui/icons-material/Verified';
import StarIcon from '@mui/icons-material/Star';
import PlayCircleOutlineIcon from '@mui/icons-material/PlayCircleOutline';
import EmergencyIcon from '@mui/icons-material/LocalPharmacy';
import styles from './Hero.module.css';

const STATS = [
  { value: '25+', label: 'Years of Excellence' },
  { value: '150+', label: 'Expert Specialists' },
  { value: '50K+', label: 'Patients Treated' },
  { value: '99%', label: 'Satisfaction Rate' },
];

export default function Hero() {
  return (
    <Box className={styles.hero}>
      {/* Background decorations */}
      <Box className={styles.bgCircle1} />
      <Box className={styles.bgCircle2} />
      <Box className={styles.bgGrid} />

      <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
        <Grid container spacing={{ xs: 4, lg: 6 }} alignItems="center" sx={{ minHeight: 'calc(100vh - 120px)', py: { xs: 8, lg: 4 } }}>
          {/* Left Content */}
          <Grid size={{ xs: 12, lg: 6 }}>
            <Chip
              icon={<VerifiedIcon sx={{ fontSize: '1rem !important' }} />}
              label="ISO 9001:2015 Certified Healthcare Provider"
              className={styles.badge}
            />

            <Typography variant="h1" className={styles.headline}>
              World-Class
              <span className={styles.accent}> Healthcare</span>
              {' '}for a Healthier You
            </Typography>

            <Typography variant="body1" className={styles.subtext}>
              At MediCare Clinic, our team of 150+ board-certified specialists delivers compassionate, evidence-based care using the latest medical technology — so you can live your healthiest life.
            </Typography>

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} mt={4} mb={5}>
              <Button
                variant="contained"
                size="large"
                component={Link}
                href="/appointment"
                startIcon={<CalendarMonthIcon />}
                className={styles.primaryBtn}
              >
                Book Appointment
              </Button>
              <Button
                variant="outlined"
                size="large"
                component={Link}
                href="tel:+18005550199"
                startIcon={<PhoneIcon />}
                className={styles.secondaryBtn}
              >
                Emergency: 24/7
              </Button>
            </Stack>

            {/* Quick Departments */}
            <Box>
              <Typography variant="caption" className={styles.quickLabel}>Quick Access</Typography>
              <Stack direction="row" spacing={1} flexWrap="wrap" mt={1} gap={1}>
                {['Cardiology', 'Neurology', 'Orthopedics', 'Pediatrics', 'Dermatology'].map((dept) => (
                  <Chip
                    key={dept}
                    label={dept}
                    size="small"
                    component={Link}
                    href={`/services/${dept.toLowerCase()}`}
                    clickable
                    className={styles.deptChip}
                  />
                ))}
              </Stack>
            </Box>

            {/* Trust Badges */}
            <Stack direction="row" spacing={3} mt={4} flexWrap="wrap" gap={2}>
              <Stack direction="row" alignItems="center" spacing={1}>
                <Box sx={{ display: 'flex' }}>
                  {[1,2,3,4,5].map(i => <StarIcon key={i} sx={{ fontSize: 16, color: '#fbbf24' }} />)}
                </Box>
                <Typography variant="caption" fontWeight={600} color="text.secondary">4.9/5 (2,400+ Reviews)</Typography>
              </Stack>
              <Stack direction="row" alignItems="center" spacing={1}>
                <VerifiedIcon sx={{ fontSize: 16, color: 'success.main' }} />
                <Typography variant="caption" fontWeight={600} color="text.secondary">JCI Accredited</Typography>
              </Stack>
            </Stack>
          </Grid>

          {/* Right Visual */}
          <Grid size={{ xs: 12, lg: 6 }}>
            <Box className={styles.visualWrap}>
              {/* Main image card */}
              <Box className={styles.mainImageCard}>
                <Box className={styles.imageGradient} />
                <Box className={styles.imageFallback}>
                  <EmergencyIcon sx={{ fontSize: 80, color: 'rgba(255,255,255,0.4)' }} />
                </Box>
              </Box>

              {/* Floating stat cards */}
              <Paper className={`${styles.floatCard} ${styles.floatCard1}`} elevation={4}>
                <Typography variant="h4" fontWeight={800} color="primary.main">50K+</Typography>
                <Typography variant="caption" color="text.secondary" fontWeight={600}>Patients Treated</Typography>
              </Paper>

              <Paper className={`${styles.floatCard} ${styles.floatCard2}`} elevation={4}>
                <Stack direction="row" spacing={0.5} alignItems="center" mb={0.5}>
                  {[1,2,3,4,5].map(i => <StarIcon key={i} sx={{ fontSize: 12, color: '#fbbf24' }} />)}
                </Stack>
                <Typography variant="body2" fontWeight={700}>Excellent</Typography>
                <Typography variant="caption" color="text.secondary">Based on 2,400+ reviews</Typography>
              </Paper>

              <Paper className={`${styles.floatCard} ${styles.floatCard3}`} elevation={4}>
                <Stack direction="row" alignItems="center" spacing={1.5}>
                  <Box sx={{ width: 40, height: 40, borderRadius: '50%', background: 'linear-gradient(135deg,#0077b6,#00b4d8)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <PhoneIcon sx={{ color: '#fff', fontSize: 18 }} />
                  </Box>
                  <Box>
                    <Typography variant="caption" color="text.secondary" display="block">Emergency Hotline</Typography>
                    <Typography variant="body2" fontWeight={700} color="primary.main">24/7 Available</Typography>
                  </Box>
                </Stack>
              </Paper>
            </Box>
          </Grid>
        </Grid>

        {/* Stats Row */}
        <Box className={styles.statsRow}>
          <Grid container spacing={0}>
            {STATS.map((stat, i) => (
              <Grid key={i} size={{ xs: 6, md: 3 }}>
                <Box className={styles.statItem} sx={{ borderRight: i < STATS.length - 1 ? '1px solid rgba(255,255,255,0.15)' : 'none' }}>
                  <Typography variant="h4" className={styles.statValue}>{stat.value}</Typography>
                  <Typography variant="body2" className={styles.statLabel}>{stat.label}</Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>
    </Box>
  );
}
