import Link from 'next/link';
import { Box, Container, Grid, Typography, Button } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import DepartmentCard from '@/components/ui/DepartmentCard/DepartmentCard';
import { DEPARTMENTS } from '@/constants/departments';
import styles from './Departments.module.css';

export default function DepartmentsSection({ limit = 8 }) {
  const display = DEPARTMENTS.slice(0, limit);
  return (
    <Box className={styles.section}>
      <Container maxWidth="xl">
        <Box className={styles.sectionHeader}>
          <Typography variant="overline" className={styles.overline}>Medical Departments</Typography>
          <Typography variant="h2" className={styles.heading}>
            Specialized Care for{' '}
            <span className={styles.accent}>Every Need</span>
          </Typography>
          <Typography variant="body1" className={styles.subtext}>
            Our 15+ medical departments are fully equipped with the latest technology and staffed by internationally trained specialists.
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {display.map((dept) => (
            <Grid key={dept.id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
              <DepartmentCard department={dept} />
            </Grid>
          ))}
        </Grid>

        <Box sx={{ textAlign: 'center', mt: 6 }}>
          <Button
            variant="outlined"
            size="large"
            component={Link}
            href="/departments"
            endIcon={<ArrowForwardIcon />}
            sx={{ borderRadius: 50, px: 4, fontWeight: 700 }}
          >
            All Departments
          </Button>
        </Box>
      </Container>
    </Box>
  );
}
