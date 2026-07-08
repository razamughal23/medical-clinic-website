'use client';
import { Fab, Zoom, Tooltip } from '@mui/material';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import useScrollToTop from '@/hooks/useScrollToTop';
import styles from './ScrollToTop.module.css';

export default function ScrollToTop() {
  const { visible, scrollToTop } = useScrollToTop(400);

  return (
    <Zoom in={visible}>
      <Tooltip title="Back to top" placement="left">
        <Fab
          size="medium"
          color="primary"
          onClick={scrollToTop}
          className={styles.fab}
          aria-label="Scroll to top"
        >
          <KeyboardArrowUpIcon />
        </Fab>
      </Tooltip>
    </Zoom>
  );
}
