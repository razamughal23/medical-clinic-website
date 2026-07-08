import { Box, Container, Grid, Typography, Stack, Paper, Button } from '@mui/material';
import Link from 'next/link';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import PersonIcon from '@mui/icons-material/Person';
import * as MuiIcons from '@mui/icons-material';
import PageBanner from '@/components/common/PageBanner/PageBanner';
import CTA from '@/components/sections/CTA/CTA';
import { DEPARTMENTS } from '@/constants/departments';

export const metadata = {
  title: 'Medical Departments',
  description: 'Explore our 15+ specialized medical departments at MediCare Clinic, each equipped with the latest technology and staffed by internationally trained specialists.',
};

export default function DepartmentsPage() {
  return (
    <>
      <PageBanner title="Medical Departments" subtitle="Specialized Care" crumbs={[{ label: 'Departments' }]} />

      <Box sx={{ py: 10, background: '#f8fafc' }}>
        <Container maxWidth="xl">
          <Box sx={{ textAlign: 'center', mb: 7 }}>
            <Typography variant="overline" sx={{ color: 'primary.main', fontWeight: 700, letterSpacing: '0.15em', display: 'block', mb: 1 }}>Our Departments</Typography>
            <Typography variant="h3" sx={{ fontWeight: 800, color: '#0d1b2e', letterSpacing: '-0.02em', mb: 2 }}>
              Specialized Care for Every Need
            </Typography>
            <Typography variant="body1" sx={{ color: '#718096', maxWidth: 620, mx: 'auto', lineHeight: 1.8 }}>
              Each of our 15+ departments is led by internationally trained specialists and equipped with cutting-edge diagnostic and therapeutic technology.
            </Typography>
          </Box>

          <Grid container spacing={3}>
            {DEPARTMENTS.map(dept => {
              const IconComponent = MuiIcons[dept.icon] || MuiIcons.MedicalServices;
              return (
                <Grid key={dept.id} size={{ xs: 12, sm: 6, lg: 4 }}>
                  <Paper elevation={0} sx={{ borderRadius: 4, overflow: 'hidden', border: '1px solid #e2e8f0', height: '100%', display: 'flex', flexDirection: 'column', transition: 'transform 0.3s, box-shadow 0.3s', '&:hover': { transform: 'translateY(-6px)', boxShadow: '0 16px 40px rgba(0,0,0,0.1)' } }}>
                    {/* Color Header */}
                    <Box sx={{ background: `linear-gradient(135deg, ${dept.color}, ${dept.color}bb)`, p: 4, display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Box sx={{ width: 64, height: 64, borderRadius: '16px', background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <IconComponent sx={{ fontSize: 36, color: '#fff' }} />
                      </Box>
                      <Box>
                        <Typography variant="h5" fontWeight={800} color="white" lineHeight={1.2}>{dept.title}</Typography>
                        <Stack direction="row" alignItems="center" spacing={0.5} mt={0.5}>
                          <PersonIcon sx={{ fontSize: 14, color: 'rgba(255,255,255,0.8)' }} />
                          <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.8)', fontWeight: 600 }}>{dept.doctorCount} Specialists</Typography>
                        </Stack>
                      </Box>
                    </Box>
                    {/* Body */}
                    <Box sx={{ p: 3, flex: 1, display: 'flex', flexDirection: 'column' }}>
                      <Typography variant="body2" color="text.secondary" lineHeight={1.75} flex={1}>{dept.description}</Typography>
                      <Button
                        component={Link}
                        href={`/services/${dept.slug}`}
                        endIcon={<ArrowForwardIcon sx={{ fontSize: '1rem !important' }} />}
                        sx={{ mt: 2, color: dept.color, fontWeight: 700, p: 0, alignSelf: 'flex-start', '&:hover': { background: 'transparent' } }}
                      >
                        Learn More
                      </Button>
                    </Box>
                  </Paper>
                </Grid>
              );
            })}
          </Grid>
        </Container>
      </Box>
      <CTA />
    </>
  );
}
