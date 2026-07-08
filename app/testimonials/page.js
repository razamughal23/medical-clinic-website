import { Box, Container, Grid, Typography, Paper, Avatar, Rating, Stack, Chip } from '@mui/material';
import FormatQuoteIcon from '@mui/icons-material/FormatQuote';
import VerifiedIcon from '@mui/icons-material/Verified';
import StarIcon from '@mui/icons-material/Star';
import PageBanner from '@/components/common/PageBanner/PageBanner';
import CTA from '@/components/sections/CTA/CTA';
import { TESTIMONIALS } from '@/constants/testimonials';

export const metadata = {
  title: 'Patient Testimonials',
  description: 'Read real patient testimonials from MediCare Clinic — real stories from real patients whose lives have been transformed by our expert healthcare team.',
};

const OVERALL_STATS = [
  { value: '4.9/5', label: 'Overall Rating' },
  { value: '2,400+', label: 'Total Reviews' },
  { value: '99%', label: 'Recommend Us' },
  { value: '98%', label: 'Would Return' },
];

export default function TestimonialsPage() {
  return (
    <>
      <PageBanner title="Patient Testimonials" subtitle="Real Stories" crumbs={[{ label: 'Testimonials' }]} />

      <Box sx={{ py: 10, background: '#f8fafc' }}>
        <Container maxWidth="xl">
          {/* Stats Banner */}
          <Paper elevation={0} sx={{ p: 4, borderRadius: 4, background: 'linear-gradient(135deg,#0077b6,#023e8a)', mb: 8 }}>
            <Grid container spacing={2}>
              {OVERALL_STATS.map(({ value, label }) => (
                <Grid key={label} size={{ xs: 6, md: 3 }}>
                  <Box sx={{ textAlign: 'center', borderRight: { md: '1px solid rgba(255,255,255,0.15)' }, py: 2 }}>
                    <Typography variant="h4" fontWeight={900} color="white">{value}</Typography>
                    <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.75)', fontWeight: 500, mt: 0.5 }}>{label}</Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Paper>

          <Box sx={{ textAlign: 'center', mb: 7 }}>
            <Typography variant="overline" sx={{ color: 'primary.main', fontWeight: 700, letterSpacing: '0.15em', display: 'block', mb: 1 }}>Patient Stories</Typography>
            <Typography variant="h3" sx={{ fontWeight: 800, color: '#0d1b2e', mb: 2 }}>What Our Patients Say</Typography>
            <Typography variant="body1" sx={{ color: '#718096', maxWidth: 600, mx: 'auto', lineHeight: 1.8 }}>
              These stories are shared by real patients with their consent. We are honoured to have made a lasting difference in their lives.
            </Typography>
          </Box>

          <Grid container spacing={3}>
            {TESTIMONIALS.map((t) => (
              <Grid key={t.id} size={{ xs: 12, md: 6, lg: 4 }}>
                <Paper elevation={0} sx={{ p: 4, borderRadius: 4, border: '1px solid #e2e8f0', background: '#fff', height: '100%', display: 'flex', flexDirection: 'column', transition: 'transform 0.3s, box-shadow 0.3s', '&:hover': { transform: 'translateY(-6px)', boxShadow: '0 20px 48px rgba(0,119,182,0.1)' } }}>
                  <FormatQuoteIcon sx={{ fontSize: 48, color: '#e0f2fe', mb: 1 }} />
                  <Chip label={t.department} size="small" color="primary" variant="outlined" sx={{ mb: 2, alignSelf: 'flex-start', fontSize: '0.72rem', fontWeight: 600 }} />
                  <Rating value={t.rating} readOnly size="small" sx={{ mb: 2 }} />
                  <Typography variant="body1" sx={{ color: '#4a5568', lineHeight: 1.8, fontStyle: 'italic', flex: 1 }}>"{t.text}"</Typography>
                  <Stack direction="row" alignItems="center" spacing={1.5} mt={3} pt={3} sx={{ borderTop: '1px solid #f0f0f0' }}>
                    <Avatar src={t.avatar} alt={t.name} sx={{ width: 50, height: 50 }} />
                    <Box>
                      <Stack direction="row" alignItems="center" spacing={0.5}>
                        <Typography variant="body2" fontWeight={700}>{t.name}</Typography>
                        <VerifiedIcon sx={{ fontSize: 14, color: 'primary.main' }} />
                      </Stack>
                      <Typography variant="caption" color="text.secondary">{t.role} · {t.date}</Typography>
                    </Box>
                  </Stack>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
      <CTA />
    </>
  );
}
