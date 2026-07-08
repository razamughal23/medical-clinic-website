import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import {
  Box, Container, Grid, Typography, Stack, Chip, Paper, Button, List, ListItem, ListItemIcon, ListItemText, Divider,
} from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import LocalAtmIcon from '@mui/icons-material/LocalAtm';
import EventIcon from '@mui/icons-material/Event';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import * as MuiIcons from '@mui/icons-material';
import PageBanner from '@/components/common/PageBanner/PageBanner';
import DoctorCard from '@/components/ui/DoctorCard/DoctorCard';
import CTA from '@/components/sections/CTA/CTA';
import { SERVICES } from '@/constants/services';
import { DOCTORS } from '@/constants/doctors';

export async function generateStaticParams() {
  return SERVICES.map(s => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = SERVICES.find(s => s.slug === slug);
  if (!service) return { title: 'Service Not Found' };
  return {
    title: `${service.title} — Medical Services`,
    description: service.shortDesc,
  };
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;
  const service = SERVICES.find(s => s.slug === slug);
  if (!service) notFound();

  const IconComponent = MuiIcons[service.icon] || MuiIcons.MedicalServices;
  const relatedDoctors = DOCTORS.filter(d => d.department.toLowerCase().includes(service.title.split(' ')[0].toLowerCase())).slice(0, 3);

  return (
    <>
      <PageBanner
        title={service.title}
        subtitle="Medical Services"
        crumbs={[{ label: 'Services', href: '/services' }, { label: service.title }]}
        bgImage={service.image}
      />

      <Box sx={{ py: 8, background: '#f8fafc' }}>
        <Container maxWidth="xl">
          <Grid container spacing={4}>
            {/* Sidebar */}
            <Grid size={{ xs: 12, md: 4, lg: 3 }}>
              <Stack spacing={3}>
                <Paper elevation={0} sx={{ p: 3, borderRadius: 4, border: '1px solid #e2e8f0' }}>
                  <Box sx={{ width: 64, height: 64, borderRadius: '16px', background: service.bgColor, display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 2 }}>
                    <IconComponent sx={{ fontSize: 32, color: service.color }} />
                  </Box>
                  <Typography variant="h5" fontWeight={800} gutterBottom>{service.title}</Typography>
                  <Stack spacing={2} mt={2}>
                    <Stack direction="row" spacing={1.5} alignItems="center">
                      <AccessTimeIcon sx={{ color: 'primary.main', fontSize: 18 }} />
                      <Box>
                        <Typography variant="caption" color="text.secondary">Duration</Typography>
                        <Typography variant="body2" fontWeight={700}>{service.duration}</Typography>
                      </Box>
                    </Stack>
                    <Stack direction="row" spacing={1.5} alignItems="center">
                      <LocalAtmIcon sx={{ color: 'primary.main', fontSize: 18 }} />
                      <Box>
                        <Typography variant="caption" color="text.secondary">Starting Price</Typography>
                        <Typography variant="body2" fontWeight={700}>{service.price}</Typography>
                      </Box>
                    </Stack>
                    <Stack direction="row" spacing={1.5} alignItems="center">
                      <EventIcon sx={{ color: 'primary.main', fontSize: 18 }} />
                      <Box>
                        <Typography variant="caption" color="text.secondary">Availability</Typography>
                        <Typography variant="body2" fontWeight={700}>{service.availability}</Typography>
                      </Box>
                    </Stack>
                  </Stack>
                  <Button variant="contained" fullWidth component={Link} href="/appointment" startIcon={<CalendarMonthIcon />} sx={{ mt: 3, borderRadius: 50, fontWeight: 700 }}>
                    Book Appointment
                  </Button>
                </Paper>

                {/* Other Services */}
                <Paper elevation={0} sx={{ p: 3, borderRadius: 4, border: '1px solid #e2e8f0' }}>
                  <Typography variant="h6" fontWeight={700} mb={2} fontSize="0.9rem">Other Services</Typography>
                  <Stack spacing={1}>
                    {SERVICES.filter(s => s.slug !== slug).slice(0, 5).map(s => {
                      const SI = MuiIcons[s.icon] || MuiIcons.MedicalServices;
                      return (
                        <Stack key={s.id} direction="row" spacing={1.5} alignItems="center" component={Link} href={`/services/${s.slug}`} sx={{ p: 1, borderRadius: 2, textDecoration: 'none', color: 'inherit', transition: 'background 0.2s', '&:hover': { background: '#f0f9ff' } }}>
                          <Box sx={{ width: 34, height: 34, borderRadius: '8px', background: s.bgColor, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                            <SI sx={{ fontSize: 18, color: s.color }} />
                          </Box>
                          <Typography variant="body2" fontWeight={600}>{s.title}</Typography>
                          <ArrowForwardIcon sx={{ fontSize: 14, ml: 'auto', color: 'text.secondary' }} />
                        </Stack>
                      );
                    })}
                  </Stack>
                </Paper>
              </Stack>
            </Grid>

            {/* Main Content */}
            <Grid size={{ xs: 12, md: 8, lg: 9 }}>
              <Stack spacing={4}>
                {/* Hero Image */}
                {service.image && (
                  <Box sx={{ borderRadius: 4, overflow: 'hidden', height: 340, position: 'relative' }}>
                    <Image src={service.image} alt={service.title} fill style={{ objectFit: 'cover' }} sizes="(max-width:960px) 100vw, 75vw" priority />
                  </Box>
                )}

                {/* Description */}
                <Paper elevation={0} sx={{ p: 4, borderRadius: 4, border: '1px solid #e2e8f0' }}>
                  <Typography variant="h5" fontWeight={700} gutterBottom>About {service.title}</Typography>
                  <Divider sx={{ mb: 3 }} />
                  <Typography variant="body1" color="text.secondary" lineHeight={1.85}>{service.description}</Typography>
                </Paper>

                {/* Features */}
                <Paper elevation={0} sx={{ p: 4, borderRadius: 4, border: '1px solid #e2e8f0' }}>
                  <Typography variant="h5" fontWeight={700} gutterBottom>What We Offer</Typography>
                  <Divider sx={{ mb: 3 }} />
                  <Grid container spacing={2}>
                    {service.features.map((f) => (
                      <Grid key={f} size={{ xs: 12, sm: 6 }}>
                        <Stack direction="row" spacing={1.5} alignItems="flex-start">
                          <CheckCircleIcon sx={{ color: 'success.main', fontSize: 20, mt: 0.2, flexShrink: 0 }} />
                          <Typography variant="body2" fontWeight={500} lineHeight={1.6}>{f}</Typography>
                        </Stack>
                      </Grid>
                    ))}
                  </Grid>
                </Paper>

                {/* Related Doctors */}
                {relatedDoctors.length > 0 && (
                  <Box>
                    <Typography variant="h5" fontWeight={700} mb={3}>Related Specialists</Typography>
                    <Grid container spacing={3}>
                      {relatedDoctors.map(doctor => (
                        <Grid key={doctor.id} size={{ xs: 12, sm: 6, md: 4 }}>
                          <DoctorCard doctor={doctor} />
                        </Grid>
                      ))}
                    </Grid>
                  </Box>
                )}
              </Stack>
            </Grid>
          </Grid>
        </Container>
      </Box>
      <CTA />
    </>
  );
}
