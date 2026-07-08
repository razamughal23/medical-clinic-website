import Link from 'next/link';
import { Box, Container, Grid, Typography, Button } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import BlogCard from '@/components/ui/BlogCard/BlogCard';
import { BLOG_POSTS } from '@/constants/blog';
import styles from './Blog.module.css';

export default function BlogSection({ limit = 3 }) {
  const display = BLOG_POSTS.slice(0, limit);
  return (
    <Box className={styles.section}>
      <Container maxWidth="xl">
        <Box className={styles.sectionHeader}>
          <Typography variant="overline" className={styles.overline}>Health Insights</Typography>
          <Typography variant="h2" className={styles.heading}>
            Latest from Our{' '}
            <span className={styles.accent}>Medical Blog</span>
          </Typography>
          <Typography variant="body1" className={styles.subtext}>
            Expert health advice, clinical insights, and wellness tips from our team of board-certified physicians.
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {display.map((post) => (
            <Grid key={post.id} size={{ xs: 12, sm: 6, lg: 4 }}>
              <BlogCard post={post} />
            </Grid>
          ))}
        </Grid>

        <Box sx={{ textAlign: 'center', mt: 6 }}>
          <Button
            variant="outlined"
            size="large"
            component={Link}
            href="/blog"
            endIcon={<ArrowForwardIcon />}
            sx={{ borderRadius: 50, px: 4, fontWeight: 700 }}
          >
            View All Articles
          </Button>
        </Box>
      </Container>
    </Box>
  );
}
