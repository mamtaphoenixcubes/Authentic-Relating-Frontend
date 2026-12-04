
'use client';

import { Box, Typography } from '@mui/material';
import { motion } from 'framer-motion';

// Import common components
import Section from '../../../_components/common/Section';
import SiteContainer from '../../../_components/common/SiteContainer';
import EventButton from '../../../_components/buttons/EventButton';

// Import theme
import theme from '../../../../theme/theme';

export default function DiscountBannerCourse() {
  // Get styles from theme
  const styles = theme.custom.discountBanner;

  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: "easeOut", delay: 0.1 }
    }
  };

  const fadeInRight = {
    hidden: { opacity: 0, x: 40 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.7, ease: "easeOut" }
    }
  };

  const scaleIn = {
    hidden: { opacity: 0, scale: 0.85 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 }
    }
  };

  const buttonAnimation = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut", delay: 0.4 }
    }
  };

  return (
    <Section
      sx={{
        pt: { xs: 5, sm: 0, md: 5, lg: 8 },
        pb: { xs: 3, sm: 2, md: 5, lg: 8 },
      }}
    >
      <SiteContainer>

        {/* DISCOUNT BANNER */}
        <Box
          sx={{
            ...styles.banner,
            position: 'relative',
            borderRadius: '43px',
            border: '2px solid transparent',

            // Gradient Border
            background: `
              linear-gradient(105.94deg, #FFC05D, #FFD078) padding-box,
              linear-gradient(105.94deg, #FFFFFF 2.2%, #999999 100%) border-box
            `,

            boxSizing: 'border-box',
            outline: 'none',
          }}
        >
          {/* CONTENT */}
          <Box sx={styles.content}>
            <Typography sx={styles.subtitle}>
              Login to Avail
            </Typography>

            <Typography sx={styles.title}>
              Discount Offers
            </Typography>

            <Typography
              sx={{
                ...styles.description,
                fontFamily: '"Red Hat Display", sans-serif',
                fontWeight: 400,
                fontStyle: 'normal',
              }}
            >
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Aenean sed urna elit. Donec imperdiet ante sit amet nibh laoreet,
              et efficitur tortor ullamcorper.
            </Typography>
            <EventButton
              variant="default"
              sx={{
                ...styles.button,
                color: '#F9F9F9',
              }}
            >
              Sign up now
            </EventButton>
          </Box>

          {/* IMAGE */}
          <Box
            component="img"
            src="/discount.png"
            alt="Discount"
            sx={styles.image}
          />
        </Box>

      </SiteContainer>
    </Section>
  );
}
