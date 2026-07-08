import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import {
  Box, Container, Grid, Typography, Stack, Chip, Paper, Avatar, Button, Divider,
} from '@mui/material';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import PersonIcon from '@mui/icons-material/Person';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import PageBanner from '@/components/common/PageBanner/PageBanner';
import BlogCard from '@/components/ui/BlogCard/BlogCard';
import CTA from '@/components/sections/CTA/CTA';
import { BLOG_POSTS } from '@/constants/blog';

export async function generateStaticParams() {
  return BLOG_POSTS.map(p => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = BLOG_POSTS.find(p => p.slug === slug);
  if (!post) return { title: 'Article Not Found' };
  return {
    title: post.title,
    description: post.excerpt.slice(0, 160),
    openGraph: { title: post.title, description: post.excerpt, images: [{ url: post.image }] },
  };
}

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;
  const post = BLOG_POSTS.find(p => p.slug === slug);
  if (!post) notFound();

  const related = BLOG_POSTS.filter(p => p.slug !== slug && p.category === post.category).slice(0, 3);

  return (
    <>
      <PageBanner
        title={post.title}
        subtitle={post.category}
        crumbs={[{ label: 'Blog', href: '/blog' }, { label: post.title }]}
        bgImage={post.image}
      />

      <Box sx={{ py: 8, background: '#f8fafc' }}>
        <Container maxWidth="xl">
          <Grid container spacing={4}>
            {/* Article */}
            <Grid size={{ xs: 12, lg: 8 }}>
              <Paper elevation={0} sx={{ borderRadius: 4, overflow: 'hidden', border: '1px solid #e2e8f0' }}>
                {/* Hero Image */}
                <Box sx={{ position: 'relative', height: 420 }}>
                  <Image src={post.image} alt={post.title} fill style={{ objectFit: 'cover' }} sizes="(max-width:960px) 100vw, 66vw" priority />
                </Box>

                <Box sx={{ p: { xs: 3, md: 5 } }}>
                  <Stack direction="row" spacing={1} mb={3} flexWrap="wrap" gap={1}>
                    <Chip label={post.category} size="small" color="primary" />
                    {post.tags?.map(tag => <Chip key={tag} label={tag} size="small" variant="outlined" sx={{ fontSize: '0.72rem' }} />)}
                  </Stack>

                  <Typography variant="h3" fontWeight={800} color="#0d1b2e" gutterBottom sx={{ letterSpacing: '-0.02em', lineHeight: 1.2 }}>
                    {post.title}
                  </Typography>

                  <Stack direction="row" spacing={3} mb={4} flexWrap="wrap" gap={1}>
                    <Stack direction="row" alignItems="center" spacing={0.75}>
                      <Avatar src={post.authorImage} alt={post.author} sx={{ width: 36, height: 36 }} />
                      <Stack>
                        <Typography variant="caption" color="text.secondary">Written by</Typography>
                        <Typography variant="body2" fontWeight={700}>{post.author}</Typography>
                      </Stack>
                    </Stack>
                    <Stack direction="row" alignItems="center" spacing={0.75}>
                      <CalendarTodayIcon sx={{ fontSize: 14, color: 'text.secondary' }} />
                      <Typography variant="body2" color="text.secondary">{post.date}</Typography>
                    </Stack>
                    <Stack direction="row" alignItems="center" spacing={0.75}>
                      <AccessTimeIcon sx={{ fontSize: 14, color: 'text.secondary' }} />
                      <Typography variant="body2" color="text.secondary">{post.readTime}</Typography>
                    </Stack>
                  </Stack>

                  <Divider sx={{ mb: 4 }} />

                  {/* Article Content */}
                  <Box
                    sx={{
                      '& p': { color: '#4a5568', lineHeight: 1.85, mb: 2, fontSize: '1.05rem' },
                      '& h2': { fontWeight: 800, color: '#0d1b2e', mt: 4, mb: 2, fontSize: { xs: '1.35rem', md: '1.6rem' } },
                      '& ul': { pl: 2, mb: 3 },
                      '& li': { color: '#4a5568', lineHeight: 1.8, mb: 0.75, fontSize: '1rem' },
                      '& strong': { color: '#1a1a2e', fontWeight: 700 },
                    }}
                    dangerouslySetInnerHTML={{ __html: post.content }}
                  />

                  <Divider sx={{ mt: 5, mb: 4 }} />

                  <Button variant="outlined" component={Link} href="/blog" startIcon={<ArrowBackIcon />} sx={{ borderRadius: 50, fontWeight: 700 }}>
                    Back to Blog
                  </Button>
                </Box>
              </Paper>
            </Grid>

            {/* Sidebar */}
            <Grid size={{ xs: 12, lg: 4 }}>
              <Stack spacing={3} sx={{ position: 'sticky', top: 100 }}>
                {/* Author Card */}
                <Paper elevation={0} sx={{ p: 3, borderRadius: 4, border: '1px solid #e2e8f0', textAlign: 'center' }}>
                  <Avatar src={post.authorImage} alt={post.author} sx={{ width: 80, height: 80, mx: 'auto', mb: 2 }} />
                  <Typography variant="h6" fontWeight={700}>{post.author}</Typography>
                  <Typography variant="caption" color="primary.main" fontWeight={600}>{post.category} Specialist</Typography>
                  <Typography variant="body2" color="text.secondary" mt={1} lineHeight={1.7}>
                    Board-certified specialist at MediCare Clinic with extensive experience in {post.category.toLowerCase()} care.
                  </Typography>
                  <Button variant="contained" size="small" component={Link} href="/appointment" sx={{ mt: 2, borderRadius: 50, fontWeight: 700 }}>
                    Book Consultation
                  </Button>
                </Paper>

                {/* Related Articles */}
                {related.length > 0 && (
                  <Paper elevation={0} sx={{ p: 3, borderRadius: 4, border: '1px solid #e2e8f0' }}>
                    <Typography variant="h6" fontWeight={700} mb={2} fontSize="0.95rem">Related Articles</Typography>
                    <Stack spacing={2}>
                      {related.map(r => (
                        <Stack key={r.id} direction="row" spacing={1.5} alignItems="flex-start" component={Link} href={`/blog/${r.slug}`} sx={{ textDecoration: 'none', color: 'inherit' }}>
                          <Box sx={{ width: 60, height: 60, borderRadius: '10px', overflow: 'hidden', flexShrink: 0, position: 'relative' }}>
                            <Image src={r.thumb || r.image} alt={r.title} fill style={{ objectFit: 'cover' }} sizes="60px" />
                          </Box>
                          <Box>
                            <Typography variant="body2" fontWeight={600} lineHeight={1.4} sx={{ '&:hover': { color: 'primary.main' } }}>{r.title}</Typography>
                            <Typography variant="caption" color="text.secondary">{r.date}</Typography>
                          </Box>
                        </Stack>
                      ))}
                    </Stack>
                  </Paper>
                )}

                {/* Tags */}
                <Paper elevation={0} sx={{ p: 3, borderRadius: 4, border: '1px solid #e2e8f0' }}>
                  <Typography variant="h6" fontWeight={700} mb={2} fontSize="0.95rem">Tags</Typography>
                  <Stack direction="row" spacing={1} flexWrap="wrap" gap={1}>
                    {post.tags?.map(tag => <Chip key={tag} label={tag} size="small" variant="outlined" clickable sx={{ fontWeight: 600, fontSize: '0.78rem' }} />)}
                  </Stack>
                </Paper>
              </Stack>
            </Grid>
          </Grid>
        </Container>
      </Box>
      <CTA />
    </>
  );
}
