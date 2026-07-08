'use client';
import { useState } from 'react';
import { Box, Container, Grid, Typography, TextField, Button, Alert, Snackbar, Paper, Stack, CircularProgress } from '@mui/material';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import SendIcon from '@mui/icons-material/Send';
import { useForm } from 'react-hook-form';
import { CLINIC_INFO } from '@/constants/navigation';
import styles from './Contact.module.css';

const CONTACT_INFO = [
  { icon: LocationOnIcon, title: 'Our Address', content: CLINIC_INFO.address, color: '#0077b6' },
  { icon: PhoneIcon, title: 'Phone Numbers', content: `${CLINIC_INFO.phone}\n${CLINIC_INFO.phone2}`, color: '#38a169', href: `tel:${CLINIC_INFO.phone}` },
  { icon: EmailIcon, title: 'Email Addresses', content: `${CLINIC_INFO.email}\n${CLINIC_INFO.email2}`, color: '#6b46c1', href: `mailto:${CLINIC_INFO.email}` },
  { icon: AccessTimeIcon, title: 'Working Hours', content: `${CLINIC_INFO.hours.weekdays}\n${CLINIC_INFO.hours.saturday}\n${CLINIC_INFO.hours.sunday}`, color: '#c05621' },
];

export default function ContactSection({ showMap = true }) {
  const [submitting, setSubmitting] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, msg: '' });
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const onSubmit = async () => {
    setSubmitting(true);
    await new Promise(r => setTimeout(r, 1500));
    setSubmitting(false);
    setSnackbar({ open: true, msg: 'Your message has been sent successfully. We will get back to you within 24 hours.' });
    reset();
  };

  return (
    <Box className={styles.section}>
      <Container maxWidth="xl">
        <Box className={styles.sectionHeader}>
          <Typography variant="overline" className={styles.overline}>Get In Touch</Typography>
          <Typography variant="h2" className={styles.heading}>
            Contact <span className={styles.accent}>MediCare Clinic</span>
          </Typography>
          <Typography variant="body1" className={styles.subtext}>
            We&apos;re here to help. Reach out to our team for appointments, inquiries, or emergency care.
          </Typography>
        </Box>

        <Grid container spacing={4} mb={6}>
          {CONTACT_INFO.map(({ icon: Icon, title, content, color, href }) => (
            <Grid key={title} size={{ xs: 12, sm: 6, lg: 3 }}>
              <Paper className={styles.infoCard} elevation={0}>
                <Box className={styles.infoIcon} style={{ background: `${color}18`, color }}>
                  <Icon sx={{ fontSize: 28 }} />
                </Box>
                <Typography variant="h6" fontWeight={700} mb={1} fontSize="1rem">{title}</Typography>
                {href ? (
                  <a href={href} className={styles.infoLink} style={{ color }}>
                    {content.split('\n').map((line, i) => <span key={i} style={{ display: 'block' }}>{line}</span>)}
                  </a>
                ) : (
                  <Typography variant="body2" color="text.secondary" sx={{ whiteSpace: 'pre-line', lineHeight: 1.8 }}>
                    {content}
                  </Typography>
                )}
              </Paper>
            </Grid>
          ))}
        </Grid>

        <Grid container spacing={4}>
          {/* Contact Form */}
          <Grid size={{ xs: 12, lg: showMap ? 5 : 8 }}>
            <Paper className={styles.formCard} elevation={0}>
              <Typography variant="h5" fontWeight={700} mb={3}>Send Us a Message</Typography>
              <form onSubmit={handleSubmit(onSubmit)}>
                <Grid container spacing={2}>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField fullWidth label="Full Name" error={!!errors.name} helperText={errors.name?.message}
                      {...register('name', { required: 'Name is required' })} />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField fullWidth label="Email Address" type="email" error={!!errors.email} helperText={errors.email?.message}
                      {...register('email', { required: 'Email is required' })} />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField fullWidth label="Phone Number" type="tel" {...register('phone')} />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField fullWidth label="Subject" error={!!errors.subject} helperText={errors.subject?.message}
                      {...register('subject', { required: 'Subject is required' })} />
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <TextField fullWidth label="Your Message" multiline rows={5} error={!!errors.message} helperText={errors.message?.message}
                      {...register('message', { required: 'Message is required', minLength: { value: 10, message: 'At least 10 characters' } })} />
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <Button type="submit" variant="contained" size="large" fullWidth endIcon={submitting ? <CircularProgress size={18} color="inherit" /> : <SendIcon />}
                      disabled={submitting} sx={{ py: 1.5, fontWeight: 700 }}>
                      {submitting ? 'Sending…' : 'Send Message'}
                    </Button>
                  </Grid>
                </Grid>
              </form>
            </Paper>
          </Grid>

          {/* Map */}
          {showMap && (
            <Grid size={{ xs: 12, lg: 7 }}>
              <Box className={styles.mapWrap}>
                <iframe
                  src={CLINIC_INFO.mapEmbedUrl}
                  width="100%" height="100%"
                  style={{ border: 0 }}
                  allowFullScreen loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="MediCare Clinic Location"
                />
              </Box>
            </Grid>
          )}
        </Grid>
      </Container>

      <Snackbar open={snackbar.open} autoHideDuration={6000} onClose={() => setSnackbar(s => ({ ...s, open: false }))} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        <Alert severity="success" variant="filled" onClose={() => setSnackbar(s => ({ ...s, open: false }))}>{snackbar.msg}</Alert>
      </Snackbar>
    </Box>
  );
}
