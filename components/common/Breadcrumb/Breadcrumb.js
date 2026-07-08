import Link from 'next/link';
import { Box, Container, Breadcrumbs, Typography } from '@mui/material';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import HomeIcon from '@mui/icons-material/Home';
import styles from './Breadcrumb.module.css';

/**
 * @param {Array} crumbs — [{ label, href }]  (last item has no href)
 */
export default function Breadcrumb({ crumbs = [] }) {
  return (
    <Box className={styles.wrapper}>
      <Container maxWidth="xl">
        <Breadcrumbs
          separator={<NavigateNextIcon fontSize="small" sx={{ color: 'rgba(255,255,255,0.5)' }} />}
          aria-label="breadcrumb"
        >
          <Link href="/" className={styles.crumbLink}>
            <HomeIcon sx={{ fontSize: 15, mr: 0.5, verticalAlign: 'middle' }} />
            Home
          </Link>
          {crumbs.map((crumb, i) =>
            crumb.href ? (
              <Link key={i} href={crumb.href} className={styles.crumbLink}>
                {crumb.label}
              </Link>
            ) : (
              <Typography key={i} className={styles.crumbActive}>
                {crumb.label}
              </Typography>
            )
          )}
        </Breadcrumbs>
      </Container>
    </Box>
  );
}
