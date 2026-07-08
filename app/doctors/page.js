'use client';
import { useState } from 'react';
import { Box, Container, Grid, Typography, TextField, MenuItem, InputAdornment, Stack, Chip } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import PageBanner from '@/components/common/PageBanner/PageBanner';
import DoctorCard from '@/components/ui/DoctorCard/DoctorCard';
import CTA from '@/components/sections/CTA/CTA';
import { DOCTORS } from '@/constants/doctors';
import { SERVICES } from '@/constants/services';
import styles from './page.module.css';

export default function DoctorsPage() {
  const [search, setSearch] = useState('');
  const [specialty, setSpecialty] = useState('All');

  const specialties = ['All', ...new Set(DOCTORS.map(d => d.specialty))];

  const filtered = DOCTORS.filter(d => {
    const matchSearch = d.name.toLowerCase().includes(search.toLowerCase()) || d.specialty.toLowerCase().includes(search.toLowerCase()) || d.department.toLowerCase().includes(search.toLowerCase());
    const matchSpecialty = specialty === 'All' || d.specialty === specialty;
    return matchSearch && matchSpecialty;
  });

  return (
    <>
      <PageBanner title="Our Doctors & Specialists" subtitle="Expert Team" crumbs={[{ label: 'Doctors' }]} />

      <Box sx={{ py: 8, background: '#f8fafc' }}>
        <Container maxWidth="xl">
          {/* Filters */}
          <Box sx={{ mb: 5, p: 3, background: '#fff', borderRadius: 4, border: '1px solid #e2e8f0', boxShadow: '0 2px 12px rgba(0,0,0,0.05)' }}>
            <Grid container spacing={2} alignItems="center">
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField
                  fullWidth placeholder="Search by name, specialty, or department…"
                  value={search} onChange={e => setSearch(e.target.value)}
                  InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon color="action" /></InputAdornment> }}
                />
              </Grid>
              <Grid size={{ xs: 12, md: 4 }}>
                <TextField select fullWidth label="Filter by Specialty" value={specialty} onChange={e => setSpecialty(e.target.value)}>
                  {specialties.map(s => <MenuItem key={s} value={s}>{s}</MenuItem>)}
                </TextField>
              </Grid>
              <Grid size={{ xs: 12, md: 2 }}>
                <Typography variant="body2" color="text.secondary" textAlign={{ md: 'right' }} fontWeight={600}>
                  {filtered.length} doctor{filtered.length !== 1 ? 's' : ''} found
                </Typography>
              </Grid>
            </Grid>
          </Box>

          {/* Doctor Grid */}
          {filtered.length > 0 ? (
            <Grid container spacing={3}>
              {filtered.map(doctor => (
                <Grid key={doctor.id} size={{ xs: 12, sm: 6, lg: 4, xl: 3 }}>
                  <DoctorCard doctor={doctor} />
                </Grid>
              ))}
            </Grid>
          ) : (
            <Box sx={{ textAlign: 'center', py: 10 }}>
              <Typography variant="h5" fontWeight={600} color="text.secondary" gutterBottom>No doctors found</Typography>
              <Typography variant="body1" color="text.secondary">Try adjusting your search or filter criteria.</Typography>
            </Box>
          )}
        </Container>
      </Box>
      <CTA />
    </>
  );
}
