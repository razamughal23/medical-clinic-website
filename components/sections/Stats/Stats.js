'use client';
import { Box, Container, Grid, Typography } from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import GroupsIcon from '@mui/icons-material/Groups';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import ThumbUpIcon from '@mui/icons-material/ThumbUp';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import styles from './Stats.module.css';

const STATS = [
  { value: '50,000+', label: 'Patients Served Annually', icon: FavoriteIcon, color: '#e53e3e' },
  { value: '150+', label: 'Board-Certified Specialists', icon: GroupsIcon, color: '#0077b6' },
  { value: '25+', label: 'Years of Excellence', icon: EmojiEventsIcon, color: '#d69e2e' },
  { value: '99%', label: 'Patient Satisfaction Rate', icon: ThumbUpIcon, color: '#38a169' },
  { value: '15+', label: 'Medical Departments', icon: MedicalServicesIcon, color: '#6b46c1' },
  { value: '24/7', label: 'Emergency Services', icon: AccessTimeIcon, color: '#c05621' },
];

export default function Stats() {
  return (
    <Box className={styles.section}>
      <Container maxWidth="xl">
        <Grid container spacing={3}>
          {STATS.map(({ value, label, icon: Icon, color }) => (
            <Grid key={label} size={{ xs: 12, sm: 6, md: 4, lg: 2 }}>
              <Box className={styles.card}>
                <Box className={styles.iconWrap} style={{ background: `${color}18`, color }}>
                  <Icon sx={{ fontSize: 32 }} />
                </Box>
                <Typography variant="h4" className={styles.value}>{value}</Typography>
                <Typography variant="body2" className={styles.label}>{label}</Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
