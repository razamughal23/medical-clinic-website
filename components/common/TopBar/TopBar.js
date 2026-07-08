'use client';
import { Box, Container, Stack, Typography, IconButton } from '@mui/material';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import YouTubeIcon from '@mui/icons-material/YouTube';
import Link from 'next/link';
import styles from './TopBar.module.css';
import { CLINIC_INFO } from '@/constants/navigation';

const SOCIAL_ICONS = { Facebook: FacebookIcon, Twitter: TwitterIcon, Instagram: InstagramIcon, LinkedIn: LinkedInIcon, YouTube: YouTubeIcon };

export default function TopBar() {
  return (
    <Box className={styles.topBar}>
      <Container maxWidth="xl">
        <Stack direction={{ xs: 'column', md: 'row' }} alignItems="center" justifyContent="space-between" spacing={1} py={0.75}>
          {/* Left: contact info */}
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={{ xs: 1, sm: 3 }} alignItems="center">
            <Stack direction="row" spacing={0.75} alignItems="center">
              <PhoneIcon sx={{ fontSize: 15, color: 'secondary.light' }} />
              <Typography variant="caption" className={styles.item}>
                <Link href={`tel:${CLINIC_INFO.phone}`}>{CLINIC_INFO.phone}</Link>
              </Typography>
            </Stack>
            <Stack direction="row" spacing={0.75} alignItems="center">
              <EmailIcon sx={{ fontSize: 15, color: 'secondary.light' }} />
              <Typography variant="caption" className={styles.item}>
                <Link href={`mailto:${CLINIC_INFO.email}`}>{CLINIC_INFO.email}</Link>
              </Typography>
            </Stack>
            <Stack direction="row" spacing={0.75} alignItems="center">
              <AccessTimeIcon sx={{ fontSize: 15, color: 'secondary.light' }} />
              <Typography variant="caption" className={styles.item}>
                Mon–Fri: 8 AM – 8 PM
              </Typography>
            </Stack>
          </Stack>

          {/* Right: social links */}
          <Stack direction="row" spacing={0.5} alignItems="center">
            {Object.entries(SOCIAL_ICONS).map(([name, Icon]) => (
              <IconButton key={name} size="small" href={`https://${name.toLowerCase()}.com`} target="_blank" rel="noopener noreferrer" className={styles.socialBtn} aria-label={name}>
                <Icon sx={{ fontSize: 16 }} />
              </IconButton>
            ))}
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
