'use client';
import { Box, Container, Grid, Typography, Avatar, Rating, Paper, Stack } from '@mui/material';
import FormatQuoteIcon from '@mui/icons-material/FormatQuote';
import VerifiedIcon from '@mui/icons-material/Verified';
import { TESTIMONIALS } from '@/constants/testimonials';
import styles from './Testimonials.module.css';

export default function Testimonials({ limit = 3 }) {
  const display = TESTIMONIALS.slice(0, limit);
  return (
    <Box className={styles.section}>
      <Container maxWidth="xl">
        <Box className={styles.sectionHeader}>
          <Typography variant="overline" className={styles.overline}>Patient Stories</Typography>
          <Typography variant="h2" className={styles.heading}>
            What Our Patients{' '}
            <span className={styles.accent}>Say About Us</span>
          </Typography>
          <Typography variant="body1" className={styles.subtext}>
            Real stories from real patients. We are honoured to have made a difference in the lives of thousands of families.
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {display.map((t) => (
            <Grid key={t.id} size={{ xs: 12, md: 4 }}>
              <Paper className={styles.card} elevation={0}>
                <FormatQuoteIcon className={styles.quoteIcon} />
                <Rating value={t.rating} readOnly size="small" sx={{ mb: 2 }} />
                <Typography variant="body1" className={styles.text}>"{t.text}"</Typography>
                <Stack direction="row" alignItems="center" spacing={1.5} mt={3} pt={3} sx={{ borderTop: '1px solid #f0f0f0' }}>
                  <Avatar src={t.avatar} alt={t.name} sx={{ width: 48, height: 48 }} />
                  <Box>
                    <Stack direction="row" alignItems="center" spacing={0.5}>
                      <Typography variant="body2" fontWeight={700}>{t.name}</Typography>
                      <VerifiedIcon sx={{ fontSize: 14, color: 'primary.main' }} />
                    </Stack>
                    <Typography variant="caption" color="text.secondary">{t.role} · {t.department}</Typography>
                  </Box>
                </Stack>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
