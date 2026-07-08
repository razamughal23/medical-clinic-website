import Link from 'next/link';
import {
  Box, Container, Grid, Typography, Stack, IconButton, TextField, Button, Divider,
} from '@mui/material';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import YouTubeIcon from '@mui/icons-material/YouTube';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import SendIcon from '@mui/icons-material/Send';
import styles from './Footer.module.css';
import { CLINIC_INFO } from '@/constants/navigation';

const QUICK_LINKS = [
  { label: 'About Us', href: '/about' },
  { label: 'Our Doctors', href: '/doctors' },
  { label: 'Departments', href: '/departments' },
  { label: 'Services', href: '/services' },
  { label: 'Appointment', href: '/appointment' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact Us', href: '/contact' },
];

const SERVICES_LINKS = [
  { label: 'Cardiology', href: '/services/cardiology' },
  { label: 'Neurology', href: '/services/neurology' },
  { label: 'Orthopedics', href: '/services/orthopedics' },
  { label: 'Pediatrics', href: '/services/pediatrics' },
  { label: 'Dermatology', href: '/services/dermatology' },
  { label: 'Gynecology & OB', href: '/services/gynecology' },
];

export default function Footer() {
  return (
    <Box component="footer" className={styles.footer}>
      <Container maxWidth="xl">
        <Grid container spacing={5}>
          {/* Brand Column */}
          <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
            <Stack direction="row" alignItems="center" gap={1.5} mb={2}>
              <Box sx={{ width: 44, height: 44, background: 'linear-gradient(135deg,#0077b6,#00b4d8)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <LocalHospitalIcon sx={{ color: '#fff', fontSize: 26 }} />
              </Box>
              <Typography className={styles.brand}>MediCare Clinic</Typography>
            </Stack>
            <Typography className={styles.description}>
              Delivering world-class healthcare with compassion and cutting-edge technology. Your health is our mission — today, tomorrow, always.
            </Typography>

            {/* Social */}
            <Box className={styles.socialRow}>
              {[FacebookIcon, TwitterIcon, InstagramIcon, LinkedInIcon, YouTubeIcon].map((Icon, i) => (
                <IconButton key={i} size="small" className={styles.socialBtn} aria-label="social link">
                  <Icon sx={{ fontSize: 17 }} />
                </IconButton>
              ))}
            </Box>
          </Grid>

          {/* Quick Links */}
          <Grid size={{ xs: 12, sm: 6, lg: 2 }}>
            <Typography className={styles.columnTitle}>Quick Links</Typography>
            <Stack spacing={0.5}>
              {QUICK_LINKS.map((l) => (
                <Link key={l.label} href={l.href} className={styles.linkItem}>
                  <ChevronRightIcon sx={{ fontSize: 14, color: '#00b4d8' }} />
                  {l.label}
                </Link>
              ))}
            </Stack>
          </Grid>

          {/* Services */}
          <Grid size={{ xs: 12, sm: 6, lg: 2 }}>
            <Typography className={styles.columnTitle}>Our Services</Typography>
            <Stack spacing={0.5}>
              {SERVICES_LINKS.map((l) => (
                <Link key={l.label} href={l.href} className={styles.linkItem}>
                  <ChevronRightIcon sx={{ fontSize: 14, color: '#00b4d8' }} />
                  {l.label}
                </Link>
              ))}
            </Stack>
          </Grid>

          {/* Contact */}
          <Grid size={{ xs: 12, sm: 6, lg: 2.5 }}>
            <Typography className={styles.columnTitle}>Contact Us</Typography>
            <Box className={styles.contactItem}>
              <LocationOnIcon className={styles.contactIcon} />
              <span>{CLINIC_INFO.address}</span>
            </Box>
            <Box className={styles.contactItem}>
              <PhoneIcon className={styles.contactIcon} />
              <span>
                <a href={`tel:${CLINIC_INFO.phone}`} className={styles.linkItem} style={{ display: 'inline' }}>{CLINIC_INFO.phone}</a>
                <br />
                <a href={`tel:${CLINIC_INFO.phone2}`} className={styles.linkItem} style={{ display: 'inline' }}>{CLINIC_INFO.phone2}</a>
              </span>
            </Box>
            <Box className={styles.contactItem}>
              <EmailIcon className={styles.contactIcon} />
              <span>
                <a href={`mailto:${CLINIC_INFO.email}`} className={styles.linkItem} style={{ display: 'inline' }}>{CLINIC_INFO.email}</a>
              </span>
            </Box>
            <Box className={styles.contactItem}>
              <AccessTimeIcon className={styles.contactIcon} />
              <span>Mon–Fri: 8 AM – 8 PM<br />Sat: 9 AM – 5 PM<br />Sun: 10 AM – 2 PM</span>
            </Box>
          </Grid>

          {/* Newsletter */}
          <Grid size={{ xs: 12, sm: 6, lg: 2.5 }}>
            <Typography className={styles.columnTitle}>Newsletter</Typography>
            <Typography sx={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.6)', mb: 2, lineHeight: 1.7 }}>
              Subscribe to receive health tips, clinic news, and wellness updates from our expert team.
            </Typography>
            <TextField
              fullWidth
              placeholder="Your email address"
              size="small"
              variant="outlined"
              className={styles.newsletterInput}
              InputProps={{ sx: { color: '#fff' } }}
            />
            <Button variant="contained" fullWidth endIcon={<SendIcon />} sx={{ mt: 1.5 }}>
              Subscribe
            </Button>
          </Grid>
        </Grid>

        {/* Bottom Bar */}
        <Box className={styles.bottom}>
          <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" alignItems="center" spacing={1}>
            <Typography className={styles.bottomText}>
              © {new Date().getFullYear()} MediCare Clinic. All rights reserved.
            </Typography>
            <Stack direction="row" spacing={2} flexWrap="wrap" justifyContent="center">
              <Link href="/privacy-policy" className={styles.bottomLink}>Privacy Policy</Link>
              <Link href="/terms-conditions" className={styles.bottomLink}>Terms & Conditions</Link>
              <Link href="/sitemap.xml" className={styles.bottomLink}>Sitemap</Link>
            </Stack>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}
