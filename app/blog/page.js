'use client';
import { useState } from 'react';
import { Box, Container, Grid, Typography, TextField, MenuItem, InputAdornment, Chip, Stack } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import PageBanner from '@/components/common/PageBanner/PageBanner';
import BlogCard from '@/components/ui/BlogCard/BlogCard';
import CTA from '@/components/sections/CTA/CTA';
import { BLOG_POSTS } from '@/constants/blog';

const CATEGORIES = ['All', ...new Set(BLOG_POSTS.map(p => p.category))];

export default function BlogPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const filtered = BLOG_POSTS.filter(p => {
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) || p.excerpt.toLowerCase().includes(search.toLowerCase()) || p.author.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === 'All' || p.category === category;
    return matchSearch && matchCat;
  });

  return (
    <>
      <PageBanner title="Health & Wellness Blog" subtitle="Expert Insights" crumbs={[{ label: 'Blog' }]} />

      <Box sx={{ py: 10, background: '#f8fafc' }}>
        <Container maxWidth="xl">
          <Box sx={{ textAlign: 'center', mb: 6 }}>
            <Typography variant="overline" sx={{ color: 'primary.main', fontWeight: 700, letterSpacing: '0.15em', display: 'block', mb: 1 }}>Health Insights</Typography>
            <Typography variant="h3" sx={{ fontWeight: 800, color: '#0d1b2e', mb: 2 }}>Latest Medical Articles</Typography>
            <Typography variant="body1" sx={{ color: '#718096', maxWidth: 580, mx: 'auto', lineHeight: 1.8 }}>
              Expert health advice, clinical insights, and wellness tips from our team of board-certified physicians.
            </Typography>
          </Box>

          {/* Filters */}
          <Box sx={{ mb: 5, p: 3, background: '#fff', borderRadius: 4, border: '1px solid #e2e8f0', boxShadow: '0 2px 12px rgba(0,0,0,0.05)' }}>
            <Grid container spacing={2} alignItems="center">
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField
                  fullWidth placeholder="Search articles…"
                  value={search} onChange={e => setSearch(e.target.value)}
                  InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon color="action" /></InputAdornment> }}
                />
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <Stack direction="row" spacing={1} flexWrap="wrap" gap={1}>
                  {CATEGORIES.map(cat => (
                    <Chip
                      key={cat}
                      label={cat}
                      clickable
                      onClick={() => setCategory(cat)}
                      variant={category === cat ? 'filled' : 'outlined'}
                      color={category === cat ? 'primary' : 'default'}
                      sx={{ fontWeight: 600 }}
                    />
                  ))}
                </Stack>
              </Grid>
            </Grid>
          </Box>

          {filtered.length > 0 ? (
            <Grid container spacing={3}>
              {filtered.map(post => (
                <Grid key={post.id} size={{ xs: 12, sm: 6, lg: 4 }}>
                  <BlogCard post={post} />
                </Grid>
              ))}
            </Grid>
          ) : (
            <Box sx={{ textAlign: 'center', py: 10 }}>
              <Typography variant="h5" fontWeight={600} color="text.secondary" gutterBottom>No articles found</Typography>
              <Typography variant="body1" color="text.secondary">Try adjusting your search or category filter.</Typography>
            </Box>
          )}
        </Container>
      </Box>
      <CTA />
    </>
  );
}
