
'use client';

import { useState } from 'react';
import {
    Box,
    Typography,
    Button,
    Stack,
} from '@mui/material';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';

import Section from '../../../_components/common/Section';
import SiteContainer from '../../../_components/common/SiteContainer';

import theme from '../../../../theme/theme';

const MotionButton = motion(Button);
const MotionBox = motion(Box);
const MotionTypography = motion(Typography);

const weights = theme?.typography?.weights || {
    light: 300,
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
};

const fontFamily =
    theme?.typography?.fontFamily || '"Red Hat Display", sans-serif';

// ANIMATIONS
const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
};

const fadeInDown = {
    hidden: { opacity: 0, y: -30 },
    visible: { opacity: 1, y: 0 },
};

const fadeIn = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
            delayChildren: 0.1,
        },
    },
};

const scaleIn = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: {
            duration: 0.5,
            ease: [0.22, 1, 0.36, 1],
        },
    },
};

// BUTTON STYLE
const getActionButtonStyle = (section, isReadMore = true) => ({
    width: { xs: '120px', sm: '120px', md: '160px' },
    height: { xs: '48px', sm: '44px', md: '48px' },
    px: { xs: 2.5, sm: 1.5, md: 2.5 },

    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',

    borderRadius: '12px',
    fontSize: { xs: '13px', sm: '12px', md: '14px' },
    fontFamily,
    fontWeight: weights.semibold,

    textTransform: 'none',
    whiteSpace: 'nowrap',

    background: isReadMore
        ? '#FFFFFF'
        : 'rgba(255,255,255,0.15)',

    color: isReadMore
        ? section.buttonColor
        : '#FFFFFF',

    backdropFilter: isReadMore ? 'none' : 'blur(10px)',
    WebkitBackdropFilter: isReadMore ? 'none' : 'blur(10px)',

    position: 'relative',
    transition: 'all 0.3s ease',
    border: 'none',

    '&::before': {
        content: '""',
        position: 'absolute',
        inset: 0,
        borderRadius: '12px',
        padding: '2px',
        background:
            'linear-gradient(106deg, #FFFFFF 34%, rgba(255,255,255,0.1) 105%)',
        WebkitMask:
            'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
        WebkitMaskComposite: 'xor',
        maskComposite: 'exclude',
        pointerEvents: 'none',
    },

    '&:hover': {
        background: isReadMore
            ? '#FFFFFF'
            : 'rgba(255,255,255,0.25)',
        boxShadow: '0 10px 25px rgba(0,0,0,0.25)',
    },
});

export default function OfferingsMoreSessions() {
    const router = useRouter();

    const [viewMode] = useState('list');

    const sections = [
        {
            title: 'Attachment Styles',
            subtitle: 'Understanding Relational Patterns',

            description:
                'Explore how early relational patterns shape connection, intimacy, and trust. Learn to heal insecure attachments, cultivate self-trust, and create healthy, secure relationships through relational intelligence and emotional awareness.',

            gradient: 'linear-gradient(135deg, #F38775, #d35232ff)',

            color: '#F38775',
            buttonColor: '#F38775',

            thumbnailImage: '/offerings/likeofferings.png',

            offeringSlug: 'attachment-styles',
        },
    ];

    return (
        <Section
            sx={{
                pt: { xs: 1, sm: 2, md: 2 },
                pb: { xs: 1, sm: 2, md: 2 },
            }}
        >
            <SiteContainer>
                <MotionBox
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                    variants={fadeIn}
                    transition={{ duration: 0.6 }}
                >
                    <Box
                        sx={{
                            pt: { xs: 0, sm: 1, md: 1 },
                            pb: { xs: 1, sm: 1, md: 1 },
                            position: 'relative',
                        }}
                    >
                        {/* HEADER */}
                        <MotionBox
                            variants={staggerContainer}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.3 }}
                        >
                            <MotionTypography
                                variants={fadeInDown}
                                transition={{ duration: 0.5 }}
                                textAlign="center"
                                sx={{
                                    fontSize: {
                                        xs: 20,
                                        sm: 22,
                                        md: 26,
                                        lg: 38,
                                    },
                                    fontWeight: weights.bold,
                                    fontFamily,
                                    color: '#000000',
                                    mb: { xs: 1, md: 2 },
                                }}
                            >
                                You may like this as well
                            </MotionTypography>

                            <MotionTypography
                                variants={fadeInUp}
                                transition={{
                                    duration: 0.5,
                                    delay: 0.15,
                                }}
                                textAlign="center"
                                sx={{
                                    fontSize: {
                                        xs: 12,
                                        sm: 13,
                                        md: 20,
                                    },
                                    fontFamily,
                                    color: '#444444',
                                    maxWidth: {
                                        xs: '100%',
                                        sm: 700,
                                        md: 1100,
                                        lg: 1300,
                                    },
                                    mx: 'auto',
                                    mb: {
                                        xs: 4,
                                        md: 5,
                                        lg: 6,
                                    },
                                    px: { xs: 2, sm: 0 },
                                }}
                            >
                                Lorem ipsum dolor sit amet, consectetur
                                adipiscing elit. Aenean sed urna elit. Ut in
                                tincidunt lacus, at convallis risus. Orci
                                varius natoque penatibus et magnis dis
                                parturient montes, nascetur ridiculus mus.
                            </MotionTypography>
                        </MotionBox>

                        {/* LIST VIEW */}
                        {viewMode === 'list' && (
                            <MotionBox
                                variants={fadeIn}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                transition={{
                                    duration: 0.6,
                                    delay: 0.2,
                                }}
                            >
                                {/* MOBILE LIST */}
                                <MotionBox
                                    sx={{
                                        display: {
                                            xs: 'flex',
                                            sm: 'none',
                                        },
                                        flexDirection: 'column',
                                        gap: 6,
                                    }}
                                    variants={staggerContainer}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true }}
                                >
                                    {sections.map((section, index) => (
                                        <MotionBox
                                            key={index}
                                            variants={scaleIn}
                                            sx={{
                                                display: 'flex',
                                                flexDirection: 'column',
                                                gap: 2,
                                            }}
                                        >
                                            {/* MOBILE IMAGE */}
                                            <motion.div
                                                initial={{
                                                    opacity: 0,
                                                    y: 40,
                                                }}
                                                whileInView={{
                                                    opacity: 1,
                                                    y: 0,
                                                }}
                                                viewport={{ once: true }}
                                                transition={{
                                                    duration: 0.5,
                                                    delay: 0.1,
                                                }}
                                            >
                                                <Box
                                                    sx={{
                                                        width: '100%',
                                                        height: 320,
                                                        borderRadius: '20px',
                                                        overflow: 'hidden',
                                                        backgroundColor: '#ccc',
                                                    }}
                                                >
                                                    <Box
                                                        component="img"
                                                        src={section.thumbnailImage}
                                                        alt={section.title}
                                                        sx={{
                                                            width: '100%',
                                                            height: '100%',
                                                            objectFit: 'cover',
                                                            transition:
                                                                'transform 0.5s ease',
                                                            '&:hover': {
                                                                transform:
                                                                    'scale(1.05)',
                                                            },
                                                        }}
                                                    />
                                                </Box>
                                            </motion.div>

                                            {/* MOBILE CARD */}
                                            <motion.div
                                                initial={{
                                                    opacity: 0,
                                                    y: 60,
                                                }}
                                                whileInView={{
                                                    opacity: 1,
                                                    y: 0,
                                                }}
                                                viewport={{ once: true }}
                                                transition={{
                                                    duration: 0.6,
                                                    delay: 0.2,
                                                }}
                                            >
                                                <MotionBox
                                                    whileHover={{
                                                        y: -6,
                                                        boxShadow:
                                                            '0 20px 40px rgba(0,0,0,0.25)',
                                                    }}
                                                    sx={{
                                                        width: '92%',
                                                        mx: 'auto',
                                                        mt: -12,
                                                        borderRadius: '20px',
                                                        background:
                                                            section.gradient,
                                                        p: 3,
                                                        color: '#fff',
                                                        boxShadow:
                                                            '0 15px 30px rgba(0,0,0,0.2)',
                                                    }}
                                                >
                                                    <Typography
                                                        sx={{
                                                            fontFamily,
                                                            fontWeight:
                                                                weights.bold,
                                                            fontSize: 18,
                                                            mb: 1,
                                                            textAlign: 'center',
                                                        }}
                                                    >
                                                        {section.title}
                                                    </Typography>

                                                    <Typography
                                                        sx={{
                                                            fontFamily,
                                                            fontSize: 13,
                                                            opacity: 0.9,
                                                            mb: 2,
                                                            textAlign: 'center',
                                                        }}
                                                    >
                                                        {section.subtitle}
                                                    </Typography>

                                                    <Typography
                                                        sx={{
                                                            fontFamily,
                                                            fontSize: 12,
                                                            lineHeight: 1.6,
                                                            textAlign: 'center',
                                                        }}
                                                        dangerouslySetInnerHTML={{
                                                            __html: section.description,
                                                        }}
                                                    />

                                                    <Stack
                                                        direction="row"
                                                        spacing={2}
                                                        sx={{ mt: 2 }}
                                                    >
                                                        <MotionButton
                                                            onClick={() =>
                                                                router.push(
                                                                    `/ourofferings/${section.offeringSlug}`
                                                                )
                                                            }
                                                            whileHover={{
                                                                scale: 1.05,
                                                                y: -3,
                                                            }}
                                                            whileTap={{
                                                                scale: 0.95,
                                                            }}
                                                            sx={getActionButtonStyle(
                                                                section,
                                                                true
                                                            )}
                                                        >
                                                            Read More
                                                        </MotionButton>

                                                        <MotionButton
                                                            onClick={() =>
                                                                router.push('/events')
                                                            }
                                                            whileHover={{
                                                                scale: 1.05,
                                                                y: -3,
                                                            }}
                                                            whileTap={{
                                                                scale: 0.95,
                                                            }}
                                                            sx={getActionButtonStyle(
                                                                section,
                                                                false
                                                            )}
                                                        >
                                                            Events
                                                        </MotionButton>
                                                    </Stack>
                                                </MotionBox>
                                            </motion.div>
                                        </MotionBox>
                                    ))}
                                </MotionBox>

                                {/* DESKTOP LIST: TEXT LEFT, IMAGE RIGHT */}
                                <Box
                                    sx={{
                                        display: {
                                            xs: 'none',
                                            sm: 'flex',
                                        },
                                        flexDirection: 'column',
                                        gap: {
                                            sm: 8,
                                            md: 10,
                                            lg: 12,
                                        },
                                        width: '100%',
                                    }}
                                >
                                    {sections.map((section, index) => (
                                        <MotionBox
                                            key={index}
                                            initial={{
                                                opacity: 0,
                                                y: 30,
                                            }}
                                            whileInView={{
                                                opacity: 1,
                                                y: 0,
                                            }}
                                            viewport={{
                                                once: true,
                                                amount: 0.2,
                                            }}
                                            transition={{
                                                duration: 0.6,
                                                delay: index * 0.15,
                                            }}
                                            sx={{
                                                position: 'relative',
                                                display: 'flex',
                                                flexDirection: 'row',
                                                alignItems: 'stretch',
                                                width: '100%',
                                                height: 'auto',
                                                minHeight: {
                                                    sm: 300,
                                                    md: 340,
                                                    lg: 500,
                                                },
                                            }}
                                        >
                                            {/* DESKTOP CARD - LEFT */}
                                            <motion.div
                                                initial={{
                                                    opacity: 0,
                                                    x: -80,
                                                    scale: 0.95,
                                                }}
                                                whileInView={{
                                                    opacity: 1,
                                                    x: 0,
                                                    scale: 1,
                                                }}
                                                viewport={{
                                                    once: true,
                                                    amount: 0.2,
                                                }}
                                                transition={{
                                                    duration: 0.9,
                                                    delay: 0.2,
                                                    ease: [
                                                        0.22,
                                                        1,
                                                        0.36,
                                                        1,
                                                    ],
                                                }}
                                                style={{
                                                    position: 'relative',
                                                    zIndex: 2,
                                                    width: '55%',
                                                    flexShrink: 0,
                                                    marginRight: '-20%',
                                                    alignSelf: 'center',
                                                }}
                                            >
                                                <MotionBox
                                                    whileHover={{
                                                        y: -5,
                                                        boxShadow:
                                                            '0 25px 50px rgba(0,0,0,0.3)',
                                                    }}
                                                    sx={{
                                                        width: '100%',
                                                        height: 'auto',
                                                        minHeight: 'auto',
                                                        maxHeight: 'none',
                                                        borderRadius: '20px',
                                                        background:
                                                            section.gradient,
                                                        p: {
                                                            sm: 3,
                                                            md: 3.5,
                                                            lg: 4,
                                                        },
                                                        color: '#F9F9F9',
                                                        boxShadow:
                                                            '0 20px 40px rgba(0,0,0,0.25)',
                                                        display: 'flex',
                                                        flexDirection: 'column',
                                                        justifyContent:
                                                            'flex-start',
                                                        gap: 2,
                                                        overflow: 'visible',
                                                    }}
                                                >
                                                    {/* CARD CONTENT */}
                                                    <Box
                                                        sx={{
                                                            width: '100%',
                                                            height: 'auto',
                                                            maxHeight: 'none',
                                                            overflow: 'visible',
                                                            display: 'flex',
                                                            flexDirection:
                                                                'column',
                                                            gap: 1,
                                                        }}
                                                    >
                                                        {/* TITLE */}
                                                        <motion.div
                                                            initial={{
                                                                opacity: 0,
                                                                y: 20,
                                                            }}
                                                            whileInView={{
                                                                opacity: 1,
                                                                y: 0,
                                                            }}
                                                            viewport={{
                                                                once: true,
                                                            }}
                                                            transition={{
                                                                duration: 0.5,
                                                                delay: 0.3,
                                                            }}
                                                        >
                                                            <Typography
                                                                sx={{
                                                                    fontFamily,
                                                                    fontWeight:
                                                                        weights.bold,
                                                                    fontSize: {
                                                                        sm: 24,
                                                                        md: 28,
                                                                        lg: 32,
                                                                    },
                                                                    lineHeight: 1.2,
                                                                    mb: 0.5,
                                                                }}
                                                            >
                                                                {section.title}
                                                            </Typography>
                                                        </motion.div>

                                                        {/* SUBTITLE */}
                                                        <motion.div
                                                            initial={{
                                                                opacity: 0,
                                                                y: 20,
                                                            }}
                                                            whileInView={{
                                                                opacity: 1,
                                                                y: 0,
                                                            }}
                                                            viewport={{
                                                                once: true,
                                                            }}
                                                            transition={{
                                                                duration: 0.5,
                                                                delay: 0.4,
                                                            }}
                                                        >
                                                            <Typography
                                                                sx={{
                                                                    fontFamily,
                                                                    fontWeight:
                                                                        weights.bold,
                                                                    fontSize: {
                                                                        sm: 14,
                                                                        md: 15,
                                                                        lg: 16,
                                                                    },
                                                                    lineHeight: 1.8,
                                                                    opacity: 0.9,
                                                                    mb: 1,
                                                                }}
                                                            >
                                                                {section.subtitle}
                                                            </Typography>
                                                        </motion.div>

                                                        {/* DESCRIPTION */}
                                                        <motion.div
                                                            initial={{
                                                                opacity: 0,
                                                                y: 20,
                                                            }}
                                                            whileInView={{
                                                                opacity: 1,
                                                                y: 0,
                                                            }}
                                                            viewport={{
                                                                once: true,
                                                            }}
                                                            transition={{
                                                                duration: 0.5,
                                                                delay: 0.5,
                                                            }}
                                                        >
                                                            <Typography
                                                                sx={{
                                                                    fontFamily,
                                                                    fontWeight:
                                                                        weights.medium,
                                                                    fontSize: {
                                                                        sm: 14,
                                                                        md: 16,
                                                                        lg: 18,
                                                                    },
                                                                    lineHeight: {
                                                                        sm: 1.5,
                                                                        md: 1.6,
                                                                        lg: 1.7,
                                                                    },
                                                                    opacity: 0.9,
                                                                    height: 'auto',
                                                                    overflow:
                                                                        'visible',
                                                                    overflowWrap:
                                                                        'break-word',
                                                                }}
                                                                dangerouslySetInnerHTML={{
                                                                    __html: section.description,
                                                                }}
                                                            />
                                                        </motion.div>
                                                    </Box>

                                                    {/* BUTTONS */}
                                                    <motion.div
                                                        initial={{
                                                            opacity: 0,
                                                            y: 20,
                                                        }}
                                                        whileInView={{
                                                            opacity: 1,
                                                            y: 0,
                                                        }}
                                                        viewport={{
                                                            once: true,
                                                        }}
                                                        transition={{
                                                            duration: 0.5,
                                                            delay: 0.6,
                                                        }}
                                                    >
                                                        <Stack
                                                            direction="row"
                                                            spacing={2}
                                                            sx={{
                                                                mt: {
                                                                    xs: 2,
                                                                    sm: 3,
                                                                    md: 4,
                                                                    lg: 10,
                                                                },
                                                                width: '100%',
                                                                flexWrap: 'wrap',
                                                                rowGap: 1,
                                                            }}
                                                        >
                                                            <MotionButton
                                                                onClick={() =>
                                                                    router.push(
                                                                        `/ourofferings/${section.offeringSlug}`
                                                                    )
                                                                }
                                                                whileHover={{
                                                                    scale: 1.05,
                                                                    y: -3,
                                                                }}
                                                                whileTap={{
                                                                    scale: 0.95,
                                                                }}
                                                                sx={getActionButtonStyle(
                                                                    section,
                                                                    true
                                                                )}
                                                            >
                                                                Read More
                                                            </MotionButton>

                                                            <MotionButton
                                                                onClick={() =>
                                                                    router.push('/events')
                                                                }
                                                                whileHover={{
                                                                    scale: 1.05,
                                                                    y: -3,
                                                                }}
                                                                whileTap={{
                                                                    scale: 0.95,
                                                                }}
                                                                sx={getActionButtonStyle(
                                                                    section,
                                                                    false
                                                                )}
                                                            >
                                                                Events
                                                            </MotionButton>
                                                        </Stack>
                                                    </motion.div>
                                                </MotionBox>
                                            </motion.div>

                                            {/* DESKTOP IMAGE - RIGHT */}
                                            <motion.div
                                                initial={{
                                                    opacity: 0,
                                                    x: 120,
                                                }}
                                                whileInView={{
                                                    opacity: 1,
                                                    x: 0,
                                                }}
                                                viewport={{
                                                    once: true,
                                                    amount: 0.2,
                                                }}
                                                transition={{
                                                    duration: 0.7,
                                                    ease: [
                                                        0.22,
                                                        1,
                                                        0.36,
                                                        1,
                                                    ],
                                                }}
                                                style={{
                                                    width: '65%',
                                                    flexShrink: 0,
                                                    position: 'relative',
                                                    alignSelf: 'stretch',
                                                    minHeight: 300,
                                                }}
                                            >
                                                <Box
                                                    sx={{
                                                        position: 'absolute',
                                                        top: '-15px',
                                                        bottom: '-15px',
                                                        left: 0,
                                                        right: 0,
                                                        borderRadius: '20px',
                                                        overflow: 'hidden',
                                                        backgroundColor: '#ccc',
                                                    }}
                                                >
                                                    <Box
                                                        component="img"
                                                        src={section.thumbnailImage}
                                                        alt={section.title}
                                                        sx={{
                                                            width: '100%',
                                                            height: '100%',
                                                            objectFit: 'cover',
                                                            transition:
                                                                'transform 0.6s ease',
                                                            '&:hover': {
                                                                transform:
                                                                    'scale(1.06)',
                                                            },
                                                        }}
                                                    />
                                                </Box>
                                            </motion.div>
                                        </MotionBox>
                                    ))}
                                </Box>
                            </MotionBox>
                        )}
                    </Box>
                </MotionBox>
            </SiteContainer>
        </Section>
    );
}
