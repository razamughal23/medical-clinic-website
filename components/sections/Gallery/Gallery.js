'use client';
import { useState } from 'react';
import Image from 'next/image';
import { Box, Container, Grid, Typography, Chip, Stack, Dialog, IconButton } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import ZoomInIcon from '@mui/icons-material/ZoomIn';
import { GALLERY_IMAGES, GALLERY_CATEGORIES } from '@/constants/gallery';
import styles from './Gallery.module.css';

export default function GallerySection({ limit }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightbox, setLightbox] = useState(null);

  const filtered = (activeCategory === 'All' ? GALLERY_IMAGES : GALLERY_IMAGES.filter(img => img.category === activeCategory)).slice(0, limit || undefined);

  return (
    <Box className={styles.section}>
      <Container maxWidth="xl">
        <Box className={styles.sectionHeader}>
          <Typography variant="overline" className={styles.overline}>Our Facilities</Typography>
          <Typography variant="h2" className={styles.heading}>
            A Glimpse Inside{' '}
            <span className={styles.accent}>MediCare Clinic</span>
          </Typography>
          <Typography variant="body1" className={styles.subtext}>
            State-of-the-art facilities, advanced medical technology, and healing environments designed for your comfort.
          </Typography>
        </Box>

        {/* Filter Chips */}
        <Stack direction="row" spacing={1} justifyContent="center" flexWrap="wrap" gap={1} mb={5}>
          {GALLERY_CATEGORIES.map((cat) => (
            <Chip
              key={cat}
              label={cat}
              clickable
              onClick={() => setActiveCategory(cat)}
              variant={activeCategory === cat ? 'filled' : 'outlined'}
              color={activeCategory === cat ? 'primary' : 'default'}
              className={styles.filterChip}
            />
          ))}
        </Stack>

        <Grid container spacing={2}>
          {filtered.map((img) => (
            <Grid key={img.id} size={{ xs: 6, sm: 4, md: 3 }}>
              <Box className={styles.imgWrap} onClick={() => setLightbox(img)}>
                <Image src={img.thumb} alt={img.title} fill style={{ objectFit: 'cover' }} sizes="25vw" />
                <Box className={styles.imgOverlay}>
                  <ZoomInIcon sx={{ color: '#fff', fontSize: 32 }} />
                  <Typography variant="caption" className={styles.imgTitle}>{img.title}</Typography>
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Lightbox */}
      <Dialog open={!!lightbox} onClose={() => setLightbox(null)} maxWidth="md" fullWidth PaperProps={{ sx: { borderRadius: 3, overflow: 'hidden', background: '#000' } }}>
        {lightbox && (
          <Box sx={{ position: 'relative', paddingTop: '60%' }}>
            <Image src={lightbox.src} alt={lightbox.title} fill style={{ objectFit: 'contain' }} />
            <IconButton onClick={() => setLightbox(null)} sx={{ position: 'absolute', top: 12, right: 12, background: 'rgba(0,0,0,0.6)', color: '#fff' }}>
              <CloseIcon />
            </IconButton>
            <Box sx={{ position: 'absolute', bottom: 0, left: 0, right: 0, p: 2, background: 'linear-gradient(transparent,rgba(0,0,0,0.7))' }}>
              <Typography variant="body2" color="white" fontWeight={600}>{lightbox.title}</Typography>
            </Box>
          </Box>
        )}
      </Dialog>
    </Box>
  );
}
