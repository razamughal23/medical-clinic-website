'use client';
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, Box, Typography, Chip, Stack, Rating, Button, Avatar } from '@mui/material';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import StarIcon from '@mui/icons-material/Star';
import styles from './DoctorCard.module.css';

export default function DoctorCard({ doctor }) {
  const { slug, name, title, specialty, department, experience, rating, reviews, image, email, phone } = doctor;

  return (
    <Card className={styles.card} elevation={0}>
      <Box className={styles.imageWrap}>
        <Image
          src={image}
          alt={name}
          fill
          style={{ objectFit: 'cover', objectPosition: 'top' }}
          sizes="(max-width:600px) 100vw, (max-width:960px) 50vw, 25vw"
        />
        <Box className={styles.overlay} />
        <Box className={styles.badges}>
          <Chip label={department} size="small" className={styles.deptChip} />
        </Box>
        <Box className={styles.hoverActions}>
          <Stack direction="row" spacing={1} justifyContent="center">
            <Box className={styles.actionBtn} component="a" href={`tel:${phone}`} aria-label="Call">
              <PhoneIcon sx={{ fontSize: 18 }} />
            </Box>
            <Box className={styles.actionBtn} component="a" href={`mailto:${email}`} aria-label="Email">
              <EmailIcon sx={{ fontSize: 18 }} />
            </Box>
            <Box className={styles.actionBtn} component={Link} href="/appointment" aria-label="Book">
              <CalendarMonthIcon sx={{ fontSize: 18 }} />
            </Box>
          </Stack>
        </Box>
      </Box>

      <CardContent className={styles.content}>
        <Typography variant="h6" className={styles.name}>{name}</Typography>
        <Typography variant="body2" className={styles.specialty}>{specialty}</Typography>
        <Typography variant="caption" className={styles.title}>{title}</Typography>

        <Stack direction="row" alignItems="center" spacing={0.5} my={1}>
          <Rating value={rating} precision={0.1} size="small" readOnly />
          <Typography variant="caption" color="text.secondary">({reviews} reviews)</Typography>
        </Stack>

        <Stack direction="row" alignItems="center" justifyContent="space-between" mt={1.5}>
          <Box>
            <Typography variant="caption" color="text.secondary" display="block">Experience</Typography>
            <Typography variant="body2" fontWeight={700} color="primary.main">{experience}</Typography>
          </Box>
          <Button
            variant="contained"
            size="small"
            component={Link}
            href={`/doctors/${slug}`}
            sx={{ borderRadius: 50, px: 2, fontSize: '0.78rem' }}
          >
            View Profile
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
}
