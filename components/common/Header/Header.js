'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  AppBar, Toolbar, Container, Box, Button, IconButton, Drawer,
  List, ListItem, ListItemButton, ListItemText, Collapse, Stack,
  Typography, Divider,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import TopBar from '../TopBar/TopBar';
import styles from './Header.module.css';
import { NAV_LINKS } from '@/constants/navigation';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState(null);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (href) => href === '/' ? pathname === '/' : pathname.startsWith(href);

  const toggleSubmenu = (label) => {
    setOpenSubmenu(openSubmenu === label ? null : label);
  };

  return (
    <>
      <TopBar />
      <AppBar position="sticky" className={`${styles.header} ${scrolled ? styles.scrolled : ''}`} elevation={0}>
        <Container maxWidth="xl">
          <Toolbar disableGutters sx={{ py: 0.5, minHeight: { xs: 64, md: 70 } }}>
            {/* Logo */}
            <Link href="/" className={styles.logo}>
              <Box className={styles.logoIcon}>
                <LocalHospitalIcon sx={{ color: '#fff', fontSize: 26 }} />
              </Box>
              <Box className={styles.logoText}>
                <Typography className={styles.brand}>MediCare</Typography>
                <Typography className={styles.tagline}>Clinic & Hospital</Typography>
              </Box>
            </Link>

            {/* Desktop Nav */}
            <Box sx={{ flexGrow: 1, display: { xs: 'none', lg: 'flex' }, justifyContent: 'center' }}>
              <ul className={styles.nav}>
                {NAV_LINKS.map((link) => (
                  <li key={link.label} className={styles.navItem}>
                    {link.children ? (
                      <>
                        <Button
                          className={`${styles.navLink} ${link.children.some(c => isActive(c.href)) ? styles.navLinkActive : ''}`}
                          endIcon={<ExpandMoreIcon sx={{ fontSize: '1rem !important' }} />}
                        >
                          {link.label}
                        </Button>
                        <Box className={styles.dropdown}>
                          {link.children.map((child) => (
                            <Link key={child.label} href={child.href} className={styles.dropdownLink}>
                              <ChevronRightIcon sx={{ fontSize: 14 }} />
                              {child.label}
                            </Link>
                          ))}
                        </Box>
                      </>
                    ) : (
                      <Button
                        component={Link}
                        href={link.href}
                        className={`${styles.navLink} ${isActive(link.href) ? styles.navLinkActive : ''}`}
                      >
                        {link.label}
                      </Button>
                    )}
                  </li>
                ))}
              </ul>
            </Box>

            {/* Book Button */}
            <Box sx={{ display: { xs: 'none', lg: 'flex' } }}>
              <Button
                variant="contained"
                component={Link}
                href="/appointment"
                startIcon={<CalendarMonthIcon />}
                size="medium"
                sx={{ ml: 2 }}
              >
                Book Appointment
              </Button>
            </Box>

            {/* Mobile Hamburger */}
            <Box sx={{ display: { xs: 'flex', lg: 'none' }, ml: 'auto' }}>
              <IconButton onClick={() => setDrawerOpen(true)} aria-label="Open menu">
                <MenuIcon />
              </IconButton>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{ sx: { width: 300, borderRadius: '16px 0 0 16px' } }}
      >
        <Box className={styles.mobileMenu}>
          <Stack direction="row" alignItems="center" justifyContent="space-between" mb={2}>
            <Stack direction="row" alignItems="center" gap={1}>
              <Box sx={{ width: 36, height: 36, background: 'linear-gradient(135deg,#0077b6,#00b4d8)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <LocalHospitalIcon sx={{ color: '#fff', fontSize: 20 }} />
              </Box>
              <Typography fontWeight={700} color="primary.main">MediCare Clinic</Typography>
            </Stack>
            <IconButton onClick={() => setDrawerOpen(false)}><CloseIcon /></IconButton>
          </Stack>
          <Divider sx={{ mb: 2 }} />

          <List disablePadding>
            {NAV_LINKS.map((link) => (
              <Box key={link.label}>
                {link.children ? (
                  <>
                    <ListItemButton
                      className={styles.mobileNavLink}
                      onClick={() => toggleSubmenu(link.label)}
                    >
                      <ListItemText primary={link.label} primaryTypographyProps={{ fontWeight: 600, fontSize: '0.95rem' }} />
                      {openSubmenu === link.label ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                    </ListItemButton>
                    <Collapse in={openSubmenu === link.label}>
                      <List disablePadding>
                        {link.children.map((child) => (
                          <ListItemButton
                            key={child.label}
                            component={Link}
                            href={child.href}
                            className={styles.mobileSubLink}
                            onClick={() => setDrawerOpen(false)}
                          >
                            <ChevronRightIcon sx={{ fontSize: 14, mr: 0.5, color: 'primary.main' }} />
                            <ListItemText primary={child.label} primaryTypographyProps={{ fontSize: '0.88rem' }} />
                          </ListItemButton>
                        ))}
                      </List>
                    </Collapse>
                  </>
                ) : (
                  <ListItemButton
                    component={Link}
                    href={link.href}
                    className={styles.mobileNavLink}
                    onClick={() => setDrawerOpen(false)}
                    selected={isActive(link.href)}
                  >
                    <ListItemText primary={link.label} primaryTypographyProps={{ fontWeight: 600, fontSize: '0.95rem' }} />
                  </ListItemButton>
                )}
              </Box>
            ))}
          </List>

          <Box sx={{ mt: 3 }}>
            <Button
              variant="contained"
              component={Link}
              href="/appointment"
              fullWidth
              size="large"
              startIcon={<CalendarMonthIcon />}
              onClick={() => setDrawerOpen(false)}
            >
              Book Appointment
            </Button>
          </Box>
        </Box>
      </Drawer>
    </>
  );
}
