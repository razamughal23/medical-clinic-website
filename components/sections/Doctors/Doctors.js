import Link from 'next/link';
import { Box, Container, Grid, Typography, Button } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import DoctorCard from '@/components/ui/DoctorCard/DoctorCard';
import { DOCTORS } from '@/constants/doctors';
import styles from './Doctors.module.css';

export default function DoctorsSection({ limit = 4 }) {
  const display = DOCTORS.slice(0, limit);
  return (
    <Box className={styles.section}>
      <Container maxWidth="xl">
        <Box className={styles.sectionHeader}>
          <Typography variant="overline" className={styles.overline}>Meet Our Team</Typography>
          <Typography variant="h2" className={styles.heading}>
            Expert Doctors &{' '}
            <span className={styles.accent}>Specialists</span>
          </Typography>
          <Typography variant="body1" className={styles.subtext}>
            Our team of 150+ board-certified physicians, surgeons, and specialists brings decades of experience and a passion for patient-centered care.
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {display.map((doctor) => (
            <Grid key={doctor.id} size={{ xs: 12, sm: 6, lg: 3 }}>
              <DoctorCard doctor={doctor} />
            </Grid>
          ))}
        </Grid>

        <Box sx={{ textAlign: 'center', mt: 6 }}>
          <Button
            variant="outlined"
            size="large"
            component={Link}
            href="/doctors"
            endIcon={<ArrowForwardIcon />}
            sx={{ borderRadius: 50, px: 4, fontWeight: 700 }}
          >
            View All Doctors
          </Button>
        </Box>
      </Container>
    </Box>
  );
}
