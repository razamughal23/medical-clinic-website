import Link from 'next/link';
import { Box, Container, Grid, Typography, Button, Stack, Paper } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import GroupsIcon from '@mui/icons-material/Groups';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import styles from './About.module.css';

const HIGHLIGHTS = [
  'Board-certified specialists across 15+ departments',
  'State-of-the-art diagnostic and surgical technology',
  'Patient-centered, evidence-based treatment plans',
  'JCI-accredited facility with 24/7 emergency care',
  'Multilingual staff and accessible care for all',
  'Comprehensive follow-up and telehealth services',
];

const AWARDS = [
  { icon: EmojiEventsIcon, title: 'Best Hospital 2023', org: 'US News & World Report' },
  { icon: GroupsIcon, title: "Patients' Choice Award", org: 'Healthgrades 2022 & 2023' },
  { icon: MedicalServicesIcon, title: 'Top Medical Center', org: 'Castle Connolly 2023' },
];

export default function About({ compact = false }) {
  return (
    <Box className={styles.section}>
      <Container maxWidth="xl">
        <Grid container spacing={{ xs: 4, lg: 8 }} alignItems="center">
          {/* Visual Side */}
          <Grid size={{ xs: 12, lg: 5 }}>
            <Box className={styles.visualSide}>
              <Box className={styles.imgMain}>
                <Box className={styles.imgFallback} />
              </Box>
              <Box className={styles.imgSecondary}>
                <Box className={styles.imgFallback2} />
              </Box>
              <Paper className={styles.experienceBadge} elevation={6}>
                <Typography variant="h3" fontWeight={900} color="primary.main">25+</Typography>
                <Typography variant="caption" fontWeight={700} color="text.secondary" sx={{ textAlign: 'center', display: 'block', lineHeight: 1.3 }}>Years of<br />Excellence</Typography>
              </Paper>
            </Box>
          </Grid>

          {/* Content Side */}
          <Grid size={{ xs: 12, lg: 7 }}>
            <Typography variant="overline" className={styles.overline}>About MediCare Clinic</Typography>
            <Typography variant="h2" className={styles.heading}>
              Committed to Your Health &{' '}
              <span className={styles.accent}>Well-Being</span>
            </Typography>
            <Typography variant="body1" className={styles.body}>
              Founded in 1998, MediCare Clinic has grown from a small family practice into a world-class multi-specialty medical center. We serve over 50,000 patients annually and are trusted by families across the region for our uncompromising commitment to quality, compassion, and innovation in healthcare.
            </Typography>
            {!compact && (
              <Typography variant="body1" className={styles.body} sx={{ mt: 2 }}>
                Our multidisciplinary team of 150+ board-certified physicians, surgeons, nurses, and allied health professionals collaborate to deliver personalized care that addresses every aspect of your health — physical, emotional, and preventive.
              </Typography>
            )}

            {/* Highlights */}
            <Box mt={3} mb={4}>
              <Grid container spacing={1}>
                {HIGHLIGHTS.map((h) => (
                  <Grid key={h} size={{ xs: 12, sm: 6 }}>
                    <Stack direction="row" spacing={1.5} alignItems="flex-start">
                      <CheckCircleIcon sx={{ color: 'success.main', fontSize: 20, mt: 0.2, flexShrink: 0 }} />
                      <Typography variant="body2" color="text.secondary" fontWeight={500}>{h}</Typography>
                    </Stack>
                  </Grid>
                ))}
              </Grid>
            </Box>

            {/* Awards */}
            {!compact && (
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} mb={4}>
                {AWARDS.map(({ icon: Icon, title, org }) => (
                  <Paper key={title} className={styles.awardCard} elevation={0}>
                    <Icon sx={{ color: 'primary.main', fontSize: 28, mb: 1 }} />
                    <Typography variant="body2" fontWeight={700}>{title}</Typography>
                    <Typography variant="caption" color="text.secondary">{org}</Typography>
                  </Paper>
                ))}
              </Stack>
            )}

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <Button variant="contained" size="large" component={Link} href="/about" endIcon={<ArrowForwardIcon />}>
                Learn More About Us
              </Button>
              <Button variant="outlined" size="large" component={Link} href="/appointment">
                Book Appointment
              </Button>
            </Stack>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
