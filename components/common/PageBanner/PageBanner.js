import { Box, Container, Typography } from '@mui/material';
import Breadcrumb from '../Breadcrumb/Breadcrumb';
import styles from './PageBanner.module.css';

/**
 * @param {string} title
 * @param {string} subtitle
 * @param {Array}  crumbs  — passed to <Breadcrumb>
 * @param {string} bgImage — optional background image URL
 */
export default function PageBanner({ title, subtitle, crumbs = [], bgImage }) {
  return (
    <Box
      className={styles.banner}
      style={bgImage ? { backgroundImage: `url(${bgImage})` } : undefined}
    >
      <Box className={styles.overlay} />
      <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
        <Box className={styles.content}>
          {subtitle && (
            <Typography className={styles.subtitle} variant="overline">
              {subtitle}
            </Typography>
          )}
          <Typography variant="h2" className={styles.title}>
            {title}
          </Typography>
          <Box sx={{ mt: 2 }}>
            <Breadcrumb crumbs={crumbs} />
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
