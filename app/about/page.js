import { Box, Container, Grid, Typography, Stack, Paper, Button, Divider } from '@mui/material';
import Link from 'next/link';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import GroupsIcon from '@mui/icons-material/Groups';
import FavoriteIcon from '@mui/icons-material/Favorite';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import PageBanner from '@/components/common/PageBanner/PageBanner';
import About from '@/components/sections/About/About';
import Stats from '@/components/sections/Stats/Stats';
import Testimonials from '@/components/sections/Testimonials/Testimonials';
import CTA from '@/components/sections/CTA/CTA';
import styles from './page.module.css';

export const metadata = {
  title: 'About Us',
  description: 'Learn about MediCare Clinic — our history, mission, values, and the expert team dedicated to delivering world-class healthcare since 1998.',
};

const VALUES = [
  { icon: FavoriteIcon, title: 'Compassion', desc: 'We treat every patient with empathy, dignity, and respect — as if they were our own family.', color: '#e53e3e' },
  { icon: EmojiEventsIcon, title: 'Excellence', desc: 'We pursue the highest standards in clinical practice, technology, and patient experience.', color: '#d69e2e' },
  { icon: GroupsIcon, title: 'Collaboration', desc: 'Our multidisciplinary teams work together to deliver holistic, integrated care for every patient.', color: '#0077b6' },
  { icon: CheckCircleIcon, title: 'Integrity', desc: 'We maintain the highest ethical standards in everything we do — with full transparency and accountability.', color: '#38a169' },
];

const MILESTONES = [
  { year: '1998', title: 'Clinic Founded', desc: 'MediCare Clinic opened its doors with 12 physicians and a commitment to compassionate community healthcare.' },
  { year: '2003', title: 'First Major Expansion', desc: 'Added dedicated cardiology, neurology, and orthopedic departments, tripling our specialty capacity.' },
  { year: '2008', title: 'JCI Accreditation', desc: 'Received Joint Commission International accreditation, the global gold standard in healthcare quality.' },
  { year: '2013', title: 'Research Center Opens', desc: 'Launched our Medical Research & Innovation Center focused on clinical trials and advanced treatment protocols.' },
  { year: '2018', title: '20th Anniversary & New Campus', desc: 'Celebrated 20 years by opening a state-of-the-art 200,000 sq ft medical campus with expanded ICU and surgical suites.' },
  { year: '2024', title: 'Telehealth & AI Integration', desc: 'Launched comprehensive telehealth platform and AI-assisted diagnostics across all departments.' },
];

export default function AboutPage() {
  return (
    <>
      <PageBanner
        title="About MediCare Clinic"
        subtitle="Our Story"
        crumbs={[{ label: 'About Us' }]}
      />

      {/* Mission Statement */}
      <Box sx={{ py: 10, background: '#fff' }}>
        <Container maxWidth="xl">
          <Grid container spacing={{ xs: 4, lg: 8 }} alignItems="center">
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography variant="overline" sx={{ color: 'primary.main', fontWeight: 700, letterSpacing: '0.15em', display: 'block', mb: 1.5 }}>Our Mission & Vision</Typography>
              <Typography variant="h3" sx={{ fontWeight: 800, color: '#0d1b2e', mb: 3, letterSpacing: '-0.02em' }}>
                Transforming Healthcare, One Life at a Time
              </Typography>
              <Typography variant="body1" sx={{ color: '#4a5568', lineHeight: 1.8, mb: 3 }}>
                Our mission is to provide compassionate, high-quality, and accessible healthcare to every patient who walks through our doors. We believe that exceptional medical care is not a privilege — it is a fundamental right that every person deserves, regardless of background or circumstance.
              </Typography>
              <Typography variant="body1" sx={{ color: '#4a5568', lineHeight: 1.8 }}>
                Our vision is to be the most trusted healthcare provider in the region — a place where clinical excellence meets genuine human compassion, and where every team member is empowered to make a meaningful difference in the lives of patients and families.
              </Typography>
              <Button variant="contained" size="large" component={Link} href="/appointment" startIcon={<CalendarMonthIcon />} sx={{ mt: 4, borderRadius: 50, fontWeight: 700 }}>
                Book an Appointment
              </Button>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Grid container spacing={2}>
                {VALUES.map(({ icon: Icon, title, desc, color }) => (
                  <Grid key={title} size={{ xs: 12, sm: 6 }}>
                    <Paper elevation={0} sx={{ p: 3, borderRadius: 4, border: '1px solid #e2e8f0', height: '100%', transition: 'transform 0.3s, box-shadow 0.3s', '&:hover': { transform: 'translateY(-4px)', boxShadow: '0 12px 32px rgba(0,0,0,0.08)' } }}>
                      <Box sx={{ width: 52, height: 52, borderRadius: '12px', background: `${color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 2 }}>
                        <Icon sx={{ color, fontSize: 26 }} />
                      </Box>
                      <Typography variant="h6" fontWeight={700} gutterBottom fontSize="1rem">{title}</Typography>
                      <Typography variant="body2" color="text.secondary" lineHeight={1.7}>{desc}</Typography>
                    </Paper>
                  </Grid>
                ))}
              </Grid>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Stats />

      {/* Timeline */}
      <Box sx={{ py: 10, background: '#f8fafc' }}>
        <Container maxWidth="xl">
          <Box sx={{ textAlign: 'center', mb: 7 }}>
            <Typography variant="overline" sx={{ color: 'primary.main', fontWeight: 700, letterSpacing: '0.15em', display: 'block', mb: 1 }}>Our Journey</Typography>
            <Typography variant="h3" sx={{ fontWeight: 800, color: '#0d1b2e', letterSpacing: '-0.02em' }}>
              25+ Years of Healthcare Excellence
            </Typography>
          </Box>
          <Box sx={{ maxWidth: 800, mx: 'auto', position: 'relative' }}>
            <Box sx={{ position: 'absolute', left: { xs: 20, md: '50%' }, top: 0, bottom: 0, width: 2, background: 'linear-gradient(180deg,#0077b6,#00b4d8)', transform: { md: 'translateX(-50%)' } }} />
            {MILESTONES.map((m, i) => (
              <Stack key={m.year} direction={{ xs: 'row', md: i % 2 === 0 ? 'row' : 'row-reverse' }} spacing={3} mb={4} sx={{ position: 'relative' }}>
                <Box sx={{ flexShrink: 0, width: { xs: 40, md: '50%' }, display: 'flex', justifyContent: { xs: 'flex-start', md: i % 2 === 0 ? 'flex-end' : 'flex-start' }, pr: { md: i % 2 === 0 ? 4 : 0 }, pl: { md: i % 2 === 1 ? 4 : 0 } }}>
                  <Paper elevation={0} sx={{ p: 3, borderRadius: 3, border: '1px solid #e2e8f0', maxWidth: 300, background: '#fff' }}>
                    <Typography variant="h5" fontWeight={900} color="primary.main" mb={0.5}>{m.year}</Typography>
                    <Typography variant="h6" fontWeight={700} mb={1} fontSize="0.95rem">{m.title}</Typography>
                    <Typography variant="body2" color="text.secondary" lineHeight={1.7}>{m.desc}</Typography>
                  </Paper>
                </Box>
                <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', flexShrink: 0 }}>
                  <Box sx={{ width: 16, height: 16, borderRadius: '50%', background: '#0077b6', border: '3px solid #fff', boxShadow: '0 0 0 3px #0077b6' }} />
                </Box>
                <Box sx={{ flex: 1, display: { xs: 'none', md: 'block' } }} />
              </Stack>
            ))}
          </Box>
        </Container>
      </Box>

      <Testimonials limit={3} />
      <CTA />
    </>
  );
}
