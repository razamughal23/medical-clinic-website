import { Box, Container, Grid, Typography, Paper, Stack } from '@mui/material';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import PhoneIcon from '@mui/icons-material/Phone';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import PageBanner from '@/components/common/PageBanner/PageBanner';
import AppointmentForm from '@/components/ui/AppointmentForm/AppointmentForm';
import { CLINIC_INFO } from '@/constants/navigation';

export const metadata = {
  title: 'Book an Appointment',
  description: 'Book an appointment at MediCare Clinic with one of our 150+ board-certified specialists. Same-day appointments available for urgent care needs.',
};

const STEPS = [
  { icon: CalendarMonthIcon, title: 'Fill the Form', desc: 'Complete the appointment request form with your details and preferred date/time.' },
  { icon: PhoneIcon, title: 'Get Confirmation', desc: 'Our team will confirm your appointment via phone or email within 24 hours.' },
  { icon: CheckCircleIcon, title: 'See Your Doctor', desc: 'Visit us at your confirmed time and receive world-class care from our specialists.' },
];

export default function AppointmentPage() {
  return (
    <>
      <PageBanner title="Book an Appointment" subtitle="Get Started" crumbs={[{ label: 'Appointment' }]} />

      <Box sx={{ py: 10, background: '#f8fafc' }}>
        <Container maxWidth="xl">
          {/* How It Works */}
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Typography variant="overline" sx={{ color: 'primary.main', fontWeight: 700, letterSpacing: '0.15em', display: 'block', mb: 1 }}>Simple Process</Typography>
            <Typography variant="h3" sx={{ fontWeight: 800, color: '#0d1b2e', mb: 2 }}>How to Book an Appointment</Typography>
          </Box>
          <Grid container spacing={3} mb={8}>
            {STEPS.map(({ icon: Icon, title, desc }, i) => (
              <Grid key={title} size={{ xs: 12, md: 4 }}>
                <Paper elevation={0} sx={{ p: 4, borderRadius: 4, border: '1px solid #e2e8f0', textAlign: 'center', height: '100%', background: '#fff', transition: 'transform 0.3s, box-shadow 0.3s', '&:hover': { transform: 'translateY(-4px)', boxShadow: '0 12px 32px rgba(0,0,0,0.08)' } }}>
                  <Box sx={{ width: 64, height: 64, borderRadius: '50%', background: 'linear-gradient(135deg,#0077b6,#00b4d8)', display: 'flex', alignItems: 'center', justifyContent: 'center', mx: 'auto', mb: 2, position: 'relative' }}>
                    <Icon sx={{ color: '#fff', fontSize: 28 }} />
                    <Box sx={{ position: 'absolute', top: -6, right: -6, width: 22, height: 22, borderRadius: '50%', background: '#fff', border: '2px solid #0077b6', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.72rem', fontWeight: 900, color: '#0077b6' }}>{i + 1}</Box>
                  </Box>
                  <Typography variant="h6" fontWeight={700} gutterBottom>{title}</Typography>
                  <Typography variant="body2" color="text.secondary" lineHeight={1.75}>{desc}</Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>

          <Grid container spacing={5}>
            {/* Form */}
            <Grid size={{ xs: 12, lg: 8 }}>
              <AppointmentForm />
            </Grid>

            {/* Sidebar Info */}
            <Grid size={{ xs: 12, lg: 4 }}>
              <Stack spacing={3}>
                <Paper elevation={0} sx={{ p: 4, borderRadius: 4, background: 'linear-gradient(135deg,#0077b6,#005a8e)', color: '#fff' }}>
                  <CalendarMonthIcon sx={{ fontSize: 40, mb: 2, color: '#caf0f8' }} />
                  <Typography variant="h5" fontWeight={800} gutterBottom>Emergency Care</Typography>
                  <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)', mb: 3, lineHeight: 1.7 }}>
                    For life-threatening emergencies, please call us immediately or visit our emergency department — available 24 hours a day, 7 days a week.
                  </Typography>
                  <Typography variant="h5" fontWeight={900} color="#caf0f8">+1 (800) 555-0199</Typography>
                </Paper>

                <Paper elevation={0} sx={{ p: 4, borderRadius: 4, border: '1px solid #e2e8f0' }}>
                  <AccessTimeIcon sx={{ fontSize: 36, color: 'primary.main', mb: 2 }} />
                  <Typography variant="h6" fontWeight={700} mb={2}>Clinic Hours</Typography>
                  <Stack spacing={1.5}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Typography variant="body2" fontWeight={600}>Mon – Fri</Typography>
                      <Typography variant="body2" color="text.secondary">8:00 AM – 8:00 PM</Typography>
                    </Stack>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Typography variant="body2" fontWeight={600}>Saturday</Typography>
                      <Typography variant="body2" color="text.secondary">9:00 AM – 5:00 PM</Typography>
                    </Stack>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Typography variant="body2" fontWeight={600}>Sunday</Typography>
                      <Typography variant="body2" color="text.secondary">10:00 AM – 2:00 PM</Typography>
                    </Stack>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Typography variant="body2" fontWeight={700} color="error.main">Emergency</Typography>
                      <Typography variant="body2" color="error.main" fontWeight={700}>24 / 7</Typography>
                    </Stack>
                  </Stack>
                </Paper>

                <Paper elevation={0} sx={{ p: 4, borderRadius: 4, border: '1px solid #e2e8f0' }}>
                  <Typography variant="h6" fontWeight={700} mb={2}>What to Bring</Typography>
                  <Stack spacing={1.5}>
                    {["Valid Photo ID (Driver's License or Passport)", "Insurance Card(s)", "List of Current Medications", "Previous Medical Records or Test Results", "Completed New Patient Forms", "Referral Letter (if required by insurance)"].map(item => (
                      <Stack key={item} direction="row" spacing={1.5} alignItems="flex-start">
                        <CheckCircleIcon sx={{ color: 'success.main', fontSize: 16, mt: 0.25, flexShrink: 0 }} />
                        <Typography variant="body2" color="text.secondary">{item}</Typography>
                      </Stack>
                    ))}
                  </Stack>
                </Paper>
              </Stack>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </>
  );
}
