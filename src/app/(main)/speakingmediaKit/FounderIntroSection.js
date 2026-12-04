"use client";

import { Box, Typography } from "@mui/material";
import Image from "next/image";
import { motion } from "framer-motion";

import Section from "@/app/_components/common/Section";
import SiteContainer from "@/app/_components/common/SiteContainer";

/* ---------- Shared styles ---------- */
const bioTextSx = {
  fontFamily: '"Red Hat Display", sans-serif',
  fontWeight: 400,
  fontSize: {
    xs: "14px",
    sm: "15px",
    md: "16px",
    lg: "16px",
    xl: "17px",
    xxl: "19px",
  },
  lineHeight: {
    xs: 1.6,
    sm: 1.7,
    md: "28.8px",
    xxl: "34px",
  },
  color: "#fff",
  mb: { xs: 2, md: 2.5, xxl: 3 },
  maxWidth: {
    xs: "100%",
    sm: 720,
    md: 900,
    xxl: 1150,
  },
};

const nameTextSx = {
  fontFamily: '"Red Hat Display", sans-serif',
  fontWeight: 700,
  fontSize: {
    xs: "14px",
    sm: "15px",
    md: "16px",
    lg: "16px",
    xxl: "20px",
  },
  lineHeight: {
    xs: 1.6,
    sm: 1.6,
    md: "28.8px",
    xxl: "34px",
  },
  color: "#fff",
  mt: { xs: 1, md: 1.5 },
};

const titleTextSx = {
  fontFamily: '"Red Hat Display", sans-serif',
  fontWeight: 400,
  fontSize: {
    xs: "14px",
    sm: "15px",
    md: "16px",
    lg: "16px",
    xxl: "19px",
  },
  lineHeight: {
    xs: 1.6,
    sm: 1.7,
    md: "28.8px",
    xxl: "34px",
  },
  color: "#fff",
  mb: { xs: 2, md: 2.5 },
  maxWidth: {
    xs: "100%",
    sm: 720,
    md: 1024,
    xxl: 1200,
  },
};

/* ---------- Fade-in helper ---------- */
function FadeIn({ children, delay = 0, y = 20 }) {
  return (
    <motion.div
      initial={{ y, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
    >
      {children}
    </motion.div>
  );
}

/* ---------- Founder Avatar ---------- */
function FounderAvatar({
  size,
  imageOffsetTop = 0,
  sizes,
  alt = "Amitabha Bhatia",
}) {
  return (
    <Box
      sx={{
        width: size,
        height: size,
        flexShrink: 0,
        background: "#FFDCA2",
        borderRadius: "50%",
        boxShadow: "0px 0px 50px 0px #00497F4D",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        mb: { xs: 1.5, sm: 2, md: 2, lg: 2, xl: 3 },
        mt: { xs: 0, sm: 2 },
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Box
        sx={{
          position: "relative",
          width: "95%",
          height: "90%",
          borderRadius: "50%",
          overflow: "hidden",
          mt: `${imageOffsetTop}px`,
        }}
      >
        <Image
          src="/Amitabhabhatia.png"
          alt={alt}
          fill
          style={{
            objectFit: "contain",
            objectPosition: "center",
          }}
          sizes={sizes}
        />
      </Box>
    </Box>
  );
}

/* ---------- Main component ---------- */
export default function FounderIntroSection() {
  return (
    <Section
      sx={{
        width: "100%",
        py: {
          xs: 3,
          sm: 3,
          md: 4,
          xxl: 5,
        },
        boxSizing: "border-box",
      }}
    >
      {/* MAIN SITE CONTAINER */}
      <SiteContainer
        sx={{
          width: "100%",
          maxWidth: {
            xs: "92%",
            sm: "98%",
            md: "900px",
            lg: "1370px",
            xl: "1680px",
            xxl: "2000px",
          },
          mx: "auto",
          px: {
            xs: 2,
            sm: 3,
            md: 3,
            lg: 4,
            xl: 5,
            xxl: 5,
          },
          boxSizing: "border-box",
        }}
      >
        {/* MAIN FOUNDER PANEL */}
        <Box
          sx={{
            position: "relative",
            width: "100%",
            maxWidth: {
              xs: "100%",
              sm: "100%",
              md: "1300px",
              lg: "1500px",
              xl: "1800px",
              xxl: "2000px",
            },
            mx: "auto",
            height: {
              xs: 820,
              sm: 380,
              md: 420,
              lg: 520,
              xl: 600,
              xxl: 700,
            },
            borderRadius: 2,
            overflow: "hidden",
            backgroundImage: "url('/Pasted.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            px: {
              xs: 2,
              sm: 3,
              md: 4,
              lg: 5,
              xl: 6,
              xxl: 9,
            },
            boxSizing: "border-box",
          }}
        >
          {/* RED GRADIENT OVERLAY */}
          <Box
            sx={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(135deg, #FF826E, #DE472F)",
              zIndex: 1,
              opacity: 0.8,
            }}
          />

          {/* GROUP BACKGROUND OVERLAY */}
          <Box
            sx={{
              position: "absolute",
              inset: 0,
              backgroundImage: "url('/group-bg.jpg')",
              backgroundSize: "cover",
              backgroundPosition: "center",
              opacity: 0.25,
              zIndex: 0,
            }}
          />

          {/* CONTENT GRID */}
          <Box
            sx={{
              position: "relative",
              zIndex: 1,
              width: "100%",
              maxWidth: {
                xs: "100%",
                md: "1200px",
                lg: "1400px",
                xl: "1600px",
                xxl: "1850px",
              },
              mx: "auto",
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "1.4fr 0.6fr",
                xxl: "1.5fr 0.5fr",
              },
              gap: {
                xs: 4,
                md: 5,
                lg: 6,
                xl: 8,
                xxl: 10,
              },
              alignItems: "center",
            }}
          >
            {/* MOBILE FOUNDER BLOCK */}
            <Box
              sx={{
                textAlign: "center",
                display: {
                  xs: "block",
                  sm: "none",
                },
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  width: "100%",
                }}
              >
                <FounderAvatar
                  size={180}
                  imageOffsetTop={40}
                  sizes="190px"
                  alt="Amitabha Bhatia, Founder of The Authentic Relating"
                />
              </Box>

              <Typography sx={{ ...nameTextSx, mt: 0 }}>
                Amitabha Bhatia
              </Typography>

              <Typography
                sx={{
                  ...titleTextSx,
                  mb: 0,
                  fontSize: 13,
                  opacity: 0.9,
                }}
              >
                Founder of The Authentic Relating
              </Typography>
            </Box>

            {/* LEFT TEXT BLOCK */}
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              style={{ width: "100%" }}
            >
              <Box>
                <FadeIn delay={0.1}>
                  <Typography sx={bioTextSx}>
                    Amitabha Bhatia is the visionary behind AuthenticRelating.com
                    and the author of The Five Dimensions of Authentic Relating
                    and The 10 Principles of Authentic Relating. A global thought
                    leader in relational intelligence, Amitabh fuses psychology,
                    somatics, energy practices, and ancient philosophy into
                    modern frameworks for transformation.
                  </Typography>
                </FadeIn>

                <FadeIn delay={0.2}>
                  <Typography sx={bioTextSx}>
                    With over a decade of experience as a speaker, mentor, and
                    corporate innovator, Amitabh has worked with executives,
                    educators, healers, and changemakers around the world. He
                    brings humor, heart, and profound depth to every room he
                    enters.
                  </Typography>
                </FadeIn>

                <FadeIn delay={0.3}>
                  <Typography sx={bioTextSx}>
                    “Authenticity is not a performance. It’s an act of courage,
                    of seeing and being seen.”
                  </Typography>
                </FadeIn>

                <FadeIn delay={0.4}>
                  <Typography sx={{ ...nameTextSx, mb: 0 }}>
                    — Amitabha Bhatia
                  </Typography>
                </FadeIn>
              </Box>
            </motion.div>

            {/* DESKTOP FOUNDER BLOCK */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <Box
                sx={{
                  textAlign: "center",
                  display: {
                    xs: "none",
                    sm: "block",
                  },
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    width: "100%",
                  }}
                >
                  <motion.div
                    initial={{ y: 30, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                  >
                    <FounderAvatar
                      size={{
                        xs: 180,
                        sm: 180,
                        md: 220,
                        lg: 300,
                        xl: 380,
                        xxl: 450,
                      }}
                      imageOffsetTop={50}
                      sizes="(max-width: 900px) 180px, (max-width: 1200px) 220px, (max-width: 1600px) 300px, (max-width: 1920px) 380px, 450px"
                      alt="Amitabha Bhatia"
                    />
                  </motion.div>
                </Box>

                <FadeIn delay={0.2}>
                  <Typography sx={{ ...nameTextSx, mb: 0 }}>
                    — Amitabha Bhatia
                  </Typography>
                </FadeIn>

                <FadeIn delay={0.3}>
                  <Typography sx={{ ...titleTextSx, mb: 0 }}>
                    Founder of The Authentic Relating
                  </Typography>
                </FadeIn>
              </Box>
            </motion.div>
          </Box>
        </Box>
      </SiteContainer>
    </Section>
  );
}