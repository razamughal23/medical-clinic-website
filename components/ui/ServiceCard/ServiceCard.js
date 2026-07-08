'use client';
import Link from 'next/link';
import { Card, CardContent, Box, Typography, Button, Stack } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import LocalAtmIcon from '@mui/icons-material/LocalAtm';
import * as MuiIcons from '@mui/icons-material';
import styles from './ServiceCard.module.css';

export default function ServiceCard({ service }) {
  const { slug, title, icon, shortDesc, color, bgColor, duration, price } = service;
  const IconComponent = MuiIcons[icon] || MuiIcons.MedicalServices;

  return (
    <Card className={styles.card} elevation={0} style={{ '--service-color': color, '--service-bg': bgColor }}>
      <CardContent className={styles.content}>
        <Box className={styles.iconWrap} style={{ background: bgColor, color: color }}>
          <IconComponent sx={{ fontSize: 32 }} />
        </Box>
        <Typography variant="h6" className={styles.title}>{title}</Typography>
        <Typography variant="body2" className={styles.desc}>{shortDesc}</Typography>

        <Stack direction="row" spacing={2} my={2}>
          <Stack direction="row" alignItems="center" spacing={0.5}>
            <AccessTimeIcon sx={{ fontSize: 14, color: 'text.secondary' }} />
            <Typography variant="caption" color="text.secondary">{duration}</Typography>
          </Stack>
          <Stack direction="row" alignItems="center" spacing={0.5}>
            <LocalAtmIcon sx={{ fontSize: 14, color: 'text.secondary' }} />
            <Typography variant="caption" color="text.secondary">{price}</Typography>
          </Stack>
        </Stack>

        <Button
          component={Link}
          href={`/services/${slug}`}
          endIcon={<ArrowForwardIcon sx={{ fontSize: '1rem !important', transition: 'transform 0.2s' }} />}
          sx={{
            color: color,
            fontWeight: 600,
            fontSize: '0.85rem',
            p: 0,
            '&:hover': { background: 'transparent' },
            '&:hover .MuiButton-endIcon svg': { transform: 'translateX(4px)' },
          }}
        >
          Learn More
        </Button>
      </CardContent>
      <Box className={styles.colorBar} style={{ background: color }} />
    </Card>
  );
}
