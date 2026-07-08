import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import {
  Box, Container, Grid, Typography, Stack, Chip, Paper, Button,
  List, ListItem, ListItemIcon, ListItemText, Divider, Avatar, Rating,
} from '@mui/material';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import SchoolIcon from '@mui/icons-material/School';
import LanguageIcon from '@mui/icons-material/Language';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import PageBanner from '@/components/common/PageBanner/PageBanner';
import CTA from '@/components/sections/CTA/CTA';
import { DOCTORS } from '@/constants/doctors';
import styles from './page.module.css';

export async function generateStaticParams() {
  return DOCTORS.map(d => ({ slug: d.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const doctor = DOCTORS.find(d => d.slug === slug);
  if (!doctor) return { title: 'Doctor Not Found' };
  return {
    title: `${doctor.name} — ${doctor.specialty}`,
    description: doctor.bio.slice(0, 160),
  };
}

export default async function DoctorDetailPage({ params }) {
  const { slug } = await params;
  const doctor = DOCTORS.find(d => d.slug === slug);
  if (!doctor) notFound();

  return (
    <>
      <PageBanner
        title={doctor.name}
        subtitle={doctor.specialty}
        crumbs={[{ label: 'Doctors', href: '/doctors' }, { label: doctor.name }]}
      />

      <Box sx={{ py: 8, background: '#f8fafc' }}>
        <Container maxWidth="xl">
          <Grid container spacing={4}>
            {/* Sidebar */}
            <Grid size={{ xs: 12, md: 4, lg: 3 }}>
              <Stack spacing={3}>
                {/* Profile Card */}
                <Paper elevation={0} sx={{ borderRadius: 4, overflow: 'hidden', border: '1px solid #e2e8f0' }}>
                  <Box sx={{ height: 320, position: 'relative', background: 'linear-gradient(145deg,#0077b6,#023e8a)' }}>
                    <Image src={doctor.image} alt={doctor.name} fill style={{ objectFit: 'cover', objectPosition: 'top' }} sizes="400px" />
                  </Box>
                  <Box sx={{ p: 3 }}>
                    <Typography variant="h5" fontWeight={800} gutterBottom>{doctor.name}</Typography>
                    <Typography variant="body2" color="primary.main" fontWeight={700} gutterBottom>{doctor.specialty}</Typography>
                    <Typography variant="caption" color="text.secondary" display="block" mb={2}>{doctor.title} · {doctor.department}</Typography>
                    <Stack direction="row" alignItems="center" spacing={1} mb={2}>
                      <Rating value={doctor.rating} precision={0.1} size="small" readOnly />
                      <Typography variant="caption" color="text.secondary">{doctor.rating} ({doctor.reviews} reviews)</Typography>
                    </Stack>
                    <Button variant="contained" fullWidth component={Link} href="/appointment" startIcon={<CalendarMonthIcon />} sx={{ borderRadius: 50, fontWeight: 700, mb: 1.5 }}>
                      Book Appointment
                    </Button>
                    <Button variant="outlined" fullWidth component="a" href={`tel:${doctor.phone}`} startIcon={<PhoneIcon />} sx={{ borderRadius: 50 }}>
                      {doctor.phone}
                    </Button>
                  </Box>
                </Paper>

                {/* Quick Info */}
                <Paper elevation={0} sx={{ p: 3, borderRadius: 4, border: '1px solid #e2e8f0' }}>
                  <Typography variant="h6" fontWeight={700} mb={2} fontSize="0.95rem">Quick Info</Typography>
                  <Stack spacing={1.5}>
                    <Stack direction="row" spacing={1.5} alignItems="center">
                      <AccessTimeIcon sx={{ color: 'primary.main', fontSize: 18 }} />
                      <Box>
                        <Typography variant="caption" color="text.secondary" display="block">Experience</Typography>
                        <Typography variant="body2" fontWeight={700}>{doctor.experience}</Typography>
                      </Box>
                    </Stack>
                    <Stack direction="row" spacing={1.5} alignItems="center">
                      <LanguageIcon sx={{ color: 'primary.main', fontSize: 18 }} />
                      <Box>
                        <Typography variant="caption" color="text.secondary" display="block">Languages</Typography>
                        <Typography variant="body2" fontWeight={700}>{doctor.languages.join(', ')}</Typography>
                      </Box>
                    </Stack>
                    <Stack direction="row" spacing={1.5} alignItems="center">
                      <EmailIcon sx={{ color: 'primary.main', fontSize: 18 }} />
                      <Box>
                        <Typography variant="caption" color="text.secondary" display="block">Email</Typography>
                        <Typography variant="body2" fontWeight={700} sx={{ wordBreak: 'break-all' }}>{doctor.email}</Typography>
                      </Box>
                    </Stack>
                  </Stack>
                </Paper>

                {/* Availability */}
                <Paper elevation={0} sx={{ p: 3, borderRadius: 4, border: '1px solid #e2e8f0' }}>
                  <Typography variant="h6" fontWeight={700} mb={2} fontSize="0.95rem">Availability</Typography>
                  <Stack spacing={1}>
                    {Object.entries(doctor.availability).map(([day, time]) => (
                      <Stack key={day} direction="row" justifyContent="space-between" alignItems="center">
                        <Typography variant="body2" fontWeight={600}>{day}</Typography>
                        <Chip label={time} size="small" color="primary" variant="outlined" sx={{ fontSize: '0.72rem', height: 22 }} />
                      </Stack>
                    ))}
                  </Stack>
                </Paper>
              </Stack>
            </Grid>

            {/* Main Content */}
            <Grid size={{ xs: 12, md: 8, lg: 9 }}>
              <Stack spacing={4}>
                {/* Biography */}
                <Paper elevation={0} sx={{ p: 4, borderRadius: 4, border: '1px solid #e2e8f0' }}>
                  <Typography variant="h5" fontWeight={700} gutterBottom>About Dr. {doctor.name.split(' ').pop()}</Typography>
                  <Divider sx={{ mb: 3 }} />
                  <Typography variant="body1" color="text.secondary" lineHeight={1.85}>{doctor.bio}</Typography>
                </Paper>

                {/* Education */}
                <Paper elevation={0} sx={{ p: 4, borderRadius: 4, border: '1px solid #e2e8f0' }}>
                  <Typography variant="h5" fontWeight={700} gutterBottom>Education & Training</Typography>
                  <Divider sx={{ mb: 3 }} />
                  <Stack spacing={3}>
                    {doctor.education.map((edu, i) => (
                      <Stack key={i} direction="row" spacing={2} alignItems="flex-start">
                        <Box sx={{ width: 44, height: 44, borderRadius: '12px', background: '#e0f2fe', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                          <SchoolIcon sx={{ color: 'primary.main', fontSize: 22 }} />
                        </Box>
                        <Box>
                          <Typography variant="body1" fontWeight={700}>{edu.degree}</Typography>
                          <Typography variant="body2" color="primary.main" fontWeight={600}>{edu.institution}</Typography>
                          <Typography variant="caption" color="text.secondary">{edu.year}</Typography>
                        </Box>
                      </Stack>
                    ))}
                  </Stack>
                </Paper>

                {/* Specializations */}
                <Paper elevation={0} sx={{ p: 4, borderRadius: 4, border: '1px solid #e2e8f0' }}>
                  <Typography variant="h5" fontWeight={700} gutterBottom>Areas of Specialization</Typography>
                  <Divider sx={{ mb: 3 }} />
                  <Grid container spacing={2}>
                    {doctor.specializations.map((spec) => (
                      <Grid key={spec} size={{ xs: 12, sm: 6 }}>
                        <Stack direction="row" spacing={1.5} alignItems="center">
                          <CheckCircleIcon sx={{ color: 'success.main', fontSize: 18 }} />
                          <Typography variant="body2" fontWeight={500}>{spec}</Typography>
                        </Stack>
                      </Grid>
                    ))}
                  </Grid>
                </Paper>

                {/* Awards */}
                {doctor.awards?.length > 0 && (
                  <Paper elevation={0} sx={{ p: 4, borderRadius: 4, border: '1px solid #e2e8f0' }}>
                    <Typography variant="h5" fontWeight={700} gutterBottom>Awards & Recognition</Typography>
                    <Divider sx={{ mb: 3 }} />
                    <Stack spacing={2}>
                      {doctor.awards.map((award) => (
                        <Stack key={award} direction="row" spacing={2} alignItems="center">
                          <EmojiEventsIcon sx={{ color: '#d69e2e', fontSize: 22 }} />
                          <Typography variant="body2" fontWeight={500}>{award}</Typography>
                        </Stack>
                      ))}
                    </Stack>
                  </Paper>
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
