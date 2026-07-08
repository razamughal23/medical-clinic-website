'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Box, Container, Grid, Typography, Accordion, AccordionSummary, AccordionDetails, Button } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { FAQ_ITEMS } from '@/constants/faq';
import styles from './FAQ.module.css';

export default function FAQSection({ limit = 6 }) {
  const [expanded, setExpanded] = useState('faq0');
  const display = FAQ_ITEMS.slice(0, limit);

  return (
    <Box className={styles.section}>
      <Container maxWidth="xl">
        <Grid container spacing={{ xs: 4, md: 8 }} alignItems="flex-start">
          <Grid size={{ xs: 12, md: 5 }}>
            <Typography variant="overline" className={styles.overline}>Common Questions</Typography>
            <Typography variant="h2" className={styles.heading}>
              Frequently Asked{' '}
              <span className={styles.accent}>Questions</span>
            </Typography>
            <Typography variant="body1" className={styles.subtext}>
              Have a question? Browse our most commonly asked questions below, or contact our team directly.
            </Typography>
            <Button
              variant="contained"
              size="large"
              component={Link}
              href="/faq"
              endIcon={<ArrowForwardIcon />}
              sx={{ mt: 4, borderRadius: 50, fontWeight: 700 }}
            >
              View All FAQs
            </Button>
          </Grid>

          <Grid size={{ xs: 12, md: 7 }}>
            {display.map((item, i) => (
              <Accordion
                key={item.id}
                expanded={expanded === `faq${i}`}
                onChange={(_, isExpanded) => setExpanded(isExpanded ? `faq${i}` : false)}
                className={styles.accordion}
                elevation={0}
              >
                <AccordionSummary expandIcon={<ExpandMoreIcon />} className={styles.summary}>
                  <Typography fontWeight={600} fontSize="0.95rem">{item.question}</Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Typography variant="body2" color="text.secondary" lineHeight={1.8}>{item.answer}</Typography>
                </AccordionDetails>
              </Accordion>
            ))}
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
