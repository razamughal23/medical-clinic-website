import { Box, CircularProgress, Typography } from '@mui/material';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import styles from './Loader.module.css';

export default function Loader({ fullScreen = false, message = 'Loading…' }) {
  return (
    <Box className={fullScreen ? styles.fullScreen : styles.inline}>
      <Box className={styles.inner}>
        <Box className={styles.iconWrap}>
          <LocalHospitalIcon sx={{ fontSize: 32, color: '#0077b6' }} />
        </Box>
        <CircularProgress size={64} thickness={2.5} sx={{ color: '#0077b6', position: 'absolute', top: 0, left: 0 }} />
        {message && (
          <Typography variant="body2" color="text.secondary" sx={{ mt: 2, fontWeight: 500 }}>
            {message}
          </Typography>
        )}
      </Box>
    </Box>
  );
}
