'use client';
import Link from 'next/link';
import Image from 'next/image';
import { Card, Box, Typography, Button } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import PersonIcon from '@mui/icons-material/Person';
import * as MuiIcons from '@mui/icons-material';
import styles from './DepartmentCard.module.css';

export default function DepartmentCard({ department }) {
  const { slug, title, icon, color, bgColor, doctorCount, description, image } = department;
  const IconComponent = MuiIcons[icon] || MuiIcons.MedicalServices;

  return (
    <Card className={styles.card} elevation={0}>
      <Box className={styles.imageWrap}>
        {image && (
          <Image src={image} alt={title} fill style={{ objectFit: 'cover' }} sizes="(max-width:600px) 100vw, 33vw" />
        )}
        <Box className={styles.overlay} style={{ background: `linear-gradient(135deg, ${color}dd, ${color}aa)` }} />
        <Box className={styles.iconCircle} style={{ background: 'rgba(255,255,255,0.15)' }}>
          <IconComponent sx={{ fontSize: 36, color: '#fff' }} />
        </Box>
      </Box>
      <Box className={styles.content}>
        <Typography variant="h6" className={styles.title}>{title}</Typography>
        <Typography variant="body2" className={styles.desc}>{description}</Typography>
        <Box className={styles.footer}>
          <Box className={styles.doctorCount}>
            <PersonIcon sx={{ fontSize: 14, color: color, mr: 0.5 }} />
            <Typography variant="caption" fontWeight={600} color={color}>{doctorCount} Specialists</Typography>
          </Box>
          <Button
            component={Link}
            href={`/services/${slug}`}
            endIcon={<ArrowForwardIcon sx={{ fontSize: '1rem !important' }} />}
            size="small"
            sx={{ color, fontWeight: 700, fontSize: '0.8rem', p: 0, '&:hover': { background: 'transparent' } }}
          >
            View
          </Button>
        </Box>
      </Box>
    </Card>
  );
}
