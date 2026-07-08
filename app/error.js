'use client';
import { useEffect } from 'react';
import Link from 'next/link';
import { Box, Container, Typography, Button } from '@mui/material';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Box
      sx={{
        minHeight: '80vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg,#f0f9ff 0%,#e0f2fe 100%)',
      }}
    >
      <Container maxWidth="sm" sx={{ textAlign: 'center', py: 8 }}>
        <ErrorOutlineIcon sx={{ fontSize: 80, color: 'error.main', mb: 3 }} />
        <Typography variant="h3" fontWeight={700} gutterBottom color="text.primary">
          Something Went Wrong
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4, fontSize: '1.1rem' }}>
          We encountered an unexpected error. Please try again or return to the homepage.
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Button variant="contained" size="large" onClick={reset}>
            Try Again
          </Button>
          <Button variant="outlined" size="large" component={Link} href="/">
            Go Home
          </Button>
        </Box>
      </Container>
    </Box>
  );
}
