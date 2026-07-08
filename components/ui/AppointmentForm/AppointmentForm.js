'use client';
import { useState } from 'react';
import {
  Box, Grid, TextField, Button, MenuItem, Alert, Snackbar,
  Typography, CircularProgress, Paper,
} from '@mui/material';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import { useForm } from 'react-hook-form';
import styles from './AppointmentForm.module.css';
import { DOCTORS } from '@/constants/doctors';
import { SERVICES } from '@/constants/services';

export default function AppointmentForm({ compact = false, onSuccess }) {
  const [submitting, setSubmitting] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    setSubmitting(true);
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1500));
    setSubmitting(false);
    setSnackbar({ open: true, message: 'Appointment request submitted successfully! We will confirm within 24 hours.', severity: 'success' });
    reset();
    if (onSuccess) onSuccess(data);
  };

  return (
    <Paper className={compact ? styles.compactForm : styles.fullForm} elevation={0}>
      {!compact && (
        <Box className={styles.header}>
          <CalendarMonthIcon sx={{ color: 'primary.main', fontSize: 32, mb: 1 }} />
          <Typography variant="h5" fontWeight={700}>Book an Appointment</Typography>
          <Typography variant="body2" color="text.secondary" mt={0.5}>
            Fill in the form below and our team will confirm your appointment within 24 hours.
          </Typography>
        </Box>
      )}

      <form onSubmit={handleSubmit(onSubmit)}>
        <Grid container spacing={2.5}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              fullWidth label="Full Name" placeholder="John Smith"
              error={!!errors.name}
              helperText={errors.name?.message}
              {...register('name', { required: 'Name is required', minLength: { value: 2, message: 'Minimum 2 characters' } })}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              fullWidth label="Phone Number" placeholder="+1 (800) 555-0199" type="tel"
              error={!!errors.phone}
              helperText={errors.phone?.message}
              {...register('phone', { required: 'Phone is required', pattern: { value: /^[\d\s\+\-\(\)]{7,}$/, message: 'Invalid phone number' } })}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              fullWidth label="Email Address" placeholder="john@example.com" type="email"
              error={!!errors.email}
              helperText={errors.email?.message}
              {...register('email', { required: 'Email is required', pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email address' } })}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              fullWidth label="Date of Birth" type="date"
              InputLabelProps={{ shrink: true }}
              error={!!errors.dob}
              helperText={errors.dob?.message}
              {...register('dob', { required: 'Date of birth is required' })}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              select fullWidth label="Department / Service"
              defaultValue=""
              error={!!errors.service}
              helperText={errors.service?.message}
              {...register('service', { required: 'Please select a service' })}
            >
              <MenuItem value="">Select Department</MenuItem>
              {SERVICES.map((s) => <MenuItem key={s.id} value={s.slug}>{s.title}</MenuItem>)}
            </TextField>
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              select fullWidth label="Preferred Doctor"
              defaultValue=""
              {...register('doctor')}
            >
              <MenuItem value="">No Preference</MenuItem>
              {DOCTORS.map((d) => <MenuItem key={d.id} value={d.slug}>{d.name} — {d.specialty}</MenuItem>)}
            </TextField>
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              fullWidth label="Preferred Date" type="date"
              InputLabelProps={{ shrink: true }}
              error={!!errors.date}
              helperText={errors.date?.message}
              {...register('date', { required: 'Please select a preferred date' })}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              select fullWidth label="Preferred Time"
              defaultValue=""
              error={!!errors.time}
              helperText={errors.time?.message}
              {...register('time', { required: 'Please select a preferred time' })}
            >
              <MenuItem value="">Select Time</MenuItem>
              {['8:00 AM','9:00 AM','10:00 AM','11:00 AM','12:00 PM','1:00 PM','2:00 PM','3:00 PM','4:00 PM','5:00 PM'].map((t) => (
                <MenuItem key={t} value={t}>{t}</MenuItem>
              ))}
            </TextField>
          </Grid>
          <Grid size={{ xs: 12 }}>
            <TextField
              fullWidth label="Reason / Additional Notes" multiline rows={3}
              placeholder="Briefly describe your symptoms or the reason for your visit…"
              {...register('notes')}
            />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <Button
              type="submit"
              variant="contained"
              size="large"
              fullWidth
              disabled={submitting}
              startIcon={submitting ? <CircularProgress size={18} color="inherit" /> : <CalendarMonthIcon />}
              sx={{ py: 1.5, fontSize: '1rem', fontWeight: 700 }}
            >
              {submitting ? 'Submitting…' : 'Book Appointment'}
            </Button>
          </Grid>
        </Grid>
      </form>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar(s => ({ ...s, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity={snackbar.severity} variant="filled" onClose={() => setSnackbar(s => ({ ...s, open: false }))}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Paper>
  );
}
