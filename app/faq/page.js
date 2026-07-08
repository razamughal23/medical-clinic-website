'use client';
import { useState } from 'react';
import { Box, Container, Grid, Typography, Accordion, AccordionSummary, AccordionDetails, Chip, Stack, TextField, InputAdornment } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import SearchIcon from '@mui/icons-material/Search';
import PageBanner from '@/components/common/PageBanner/PageBanner';
import CTA from '@/components/sections/CTA/CTA';
import { FAQ_ITEMS, FAQ_CATEGORIES } from '@/constants/faq';

export default function FAQPage() {
  const [expanded, setExpanded] = useState(false);
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = FAQ_ITEMS.filter(item => {
    const matchCat = category === 'All' || item.category === category;
    const matchSearch = item.question.toLowerCase().includes(search.toLowerCase()) || item.answer.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <>
      <PageBanner title="Frequently Asked Questions" subtitle="Help Center" crumbs={[{ label: 'FAQ' }]} />

      <Box sx={{ py: 10, background: '#f8fafc' }}>
        <Container maxWidth="xl">
          <Box sx={{ textAlign: 'center', mb: 6 }}>
            <Typography variant="overline" sx={{ color: 'primary.main', fontWeight: 700, letterSpacing: '0.15em', display: 'block', mb: 1 }}>Common Questions</Typography>
            <Typography variant="h3" sx={{ fontWeight: 800, color: '#0d1b2e', mb: 2 }}>How Can We Help You?</Typography>
            <Typography variant="body1" sx={{ color: '#718096', maxWidth: 580, mx: 'auto', lineHeight: 1.8, mb: 4 }}>
              Find answers to our most frequently asked questions below. Can&apos;t find what you&apos;re looking for? Contact our team directly.
            </Typography>
            <TextField
              placeholder="Search questions…" value={search}
              onChange={e => setSearch(e.target.value)}
              sx={{ maxWidth: 500, width: '100%', background: '#fff' }}
              InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon color="action" /></InputAdornment> }}
            />
          </Box>

          {/* Category Filter */}
          <Stack direction="row" spacing={1} justifyContent="center" flexWrap="wrap" gap={1} mb={6}>
            {FAQ_CATEGORIES.map(cat => (
              <Chip
                key={cat} label={cat} clickable
                onClick={() => setCategory(cat)}
                variant={category === cat ? 'filled' : 'outlined'}
                color={category === cat ? 'primary' : 'default'}
                sx={{ fontWeight: 600 }}
              />
            ))}
          </Stack>

          <Grid container spacing={4}>
            <Grid size={{ xs: 12, lg: 8, xl: 7 }} sx={{ mx: 'auto' }}>
              {filtered.length > 0 ? (
                filtered.map((item, i) => (
                  <Accordion
                    key={item.id}
                    expanded={expanded === `faq-${i}`}
                    onChange={(_, isExpanded) => setExpanded(isExpanded ? `faq-${i}` : false)}
                    elevation={0}
                    sx={{ border: '1px solid #e2e8f0', borderRadius: '12px !important', mb: 1.5, '&:before': { display: 'none' }, transition: 'box-shadow 0.2s', '&:hover': { boxShadow: '0 4px 16px rgba(0,119,182,0.08)' } }}
                  >
                    <AccordionSummary expandIcon={<ExpandMoreIcon sx={{ color: 'primary.main' }} />} sx={{ px: 3, py: 1.5 }}>
                      <Box>
                        <Chip label={item.category} size="small" sx={{ mb: 0.5, fontSize: '0.68rem', height: 20 }} color="primary" variant="outlined" />
                        <Typography fontWeight={700} fontSize="0.95rem" lineHeight={1.4}>{item.question}</Typography>
                      </Box>
                    </AccordionSummary>
                    <AccordionDetails sx={{ px: 3, pb: 3 }}>
                      <Typography variant="body2" color="text.secondary" lineHeight={1.85}>{item.answer}</Typography>
                    </AccordionDetails>
                  </Accordion>
                ))
              ) : (
                <Box sx={{ textAlign: 'center', py: 8 }}>
                  <Typography variant="h5" fontWeight={600} color="text.secondary" gutterBottom>No results found</Typography>
                  <Typography variant="body1" color="text.secondary">Try different keywords or select a different category.</Typography>
                </Box>
              )}
            </Grid>
          </Grid>
        </Container>
      </Box>
      <CTA />
    </>
  );
}
