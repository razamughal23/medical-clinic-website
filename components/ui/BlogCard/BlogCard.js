import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, Box, Typography, Chip, Stack, Avatar, Button } from '@mui/material';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import styles from './BlogCard.module.css';
import { truncate } from '@/utils/helpers';

export default function BlogCard({ post }) {
  const { slug, title, category, author, authorImage, date, readTime, image, excerpt } = post;

  return (
    <Card className={styles.card} elevation={0}>
      <Box className={styles.imageWrap} component={Link} href={`/blog/${slug}`}>
        <Image src={image} alt={title} fill style={{ objectFit: 'cover' }} sizes="(max-width:600px) 100vw, (max-width:960px) 50vw, 33vw" />
        <Box className={styles.overlay} />
        <Chip label={category} size="small" className={styles.catChip} />
      </Box>

      <CardContent className={styles.content}>
        <Stack direction="row" spacing={2} mb={1.5} alignItems="center">
          <Stack direction="row" alignItems="center" spacing={0.5}>
            <CalendarTodayIcon sx={{ fontSize: 12, color: 'text.secondary' }} />
            <Typography variant="caption" color="text.secondary">{date}</Typography>
          </Stack>
          <Stack direction="row" alignItems="center" spacing={0.5}>
            <AccessTimeIcon sx={{ fontSize: 12, color: 'text.secondary' }} />
            <Typography variant="caption" color="text.secondary">{readTime}</Typography>
          </Stack>
        </Stack>

        <Typography variant="h6" className={styles.title} component={Link} href={`/blog/${slug}`}>
          {title}
        </Typography>
        <Typography variant="body2" className={styles.excerpt}>{truncate(excerpt, 22)}</Typography>

        <Box className={styles.footer}>
          <Stack direction="row" alignItems="center" spacing={1}>
            <Avatar src={authorImage} alt={author} sx={{ width: 32, height: 32 }} />
            <Typography variant="caption" fontWeight={600} color="text.primary">{author}</Typography>
          </Stack>
          <Button
            component={Link}
            href={`/blog/${slug}`}
            endIcon={<ArrowForwardIcon sx={{ fontSize: '1rem !important' }} />}
            size="small"
            sx={{ fontWeight: 700, fontSize: '0.8rem', p: 0, '&:hover': { background: 'transparent' } }}
          >
            Read More
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}
