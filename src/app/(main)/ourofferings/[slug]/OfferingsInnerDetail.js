
'use client';

import { useState, useEffect } from 'react';
import {
    Box,
    Grid,
    Typography,
    Card,
} from '@mui/material';

import AccessTimeIcon from '@mui/icons-material/AccessTime';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import LanguageIcon from '@mui/icons-material/Language';

import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';

// Import theme modules
import theme from '../../../../theme/theme';
import colors from '../../../../theme/colors';
import typography from '../../../../theme/typography';
import spacing from '../../../../theme/spacing';

// Import EventButton
import EventButton from '../../../_components/buttons/EventButton';

// Import SiteContainer
import SiteContainer from '../../../_components/common/SiteContainer';

const MotionBox = motion(Box);
const MotionTypography = motion(Typography);
const MotionCard = motion(Card);

// =====================================================
// THEME SHORTCUTS
// =====================================================

const weights = typography?.weights || {
    light: 300,
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
};

const fontFamily =
    typography?.fonts?.body || '"Red Hat Display", sans-serif';

const innerColors = colors?.offeringsInnerDetail || {
    title: '#3096E1',
    description: '#4B5563',
    relatedEventsTitle: '#444444',
    viewAll: '#0077D1',
    viewAllHover: '#0055A0',
    bulletBg: '#3096E1',
    bulletText: '#ffffff',
    eventCardBackground:
        'linear-gradient(100deg,#3B82C4 0%,#7FB3E6 25%,#9EC5EA 45%,#f4edfb 100%,#ffffff 90%)',
    eventCardBorder: 'rgba(255,255,255,0.6)',
    eventCardHoverShadow: '0 20px 40px rgba(0,0,0,0.2)',
    eventText: '#ffffff',
    eventTextMuted: 'rgba(255,255,255,0.9)',
    eventImageBg: '#ffffff',
};

const innerType = typography?.offeringsInnerDetail || {
    title: {
        fontFamily: '"Red Hat Display", sans-serif',
        fontWeight: 600,
        fontSize: {
            xs: '22px',
            sm: '26px',
            md: '34px',
            lg: '40px',
            xl: '44px',
        },
        lineHeight: {
            xs: 1.3,
            sm: 1.25,
            md: 1.2,
            lg: 1.1,
            xl: 1.05,
        },
        letterSpacing: '0%',
    },

    description: {
        fontFamily: '"Red Hat Display", sans-serif',
        fontWeight: 400,
        fontSize: {
            xs: 13,
            sm: 6.5,
            md: 10,
            lg: 15,
            xl: 16,
        },
        lineHeight: 1.9,
    },

    relatedEventsHeader: {
        fontFamily: '"Red Hat Display", sans-serif',
        fontWeight: 700,
        fontSize: {
            xs: '20px',
            sm: '22px',
            md: '24px',
            lg: '26px',
            xl: '28px',
        },
        lineHeight: {
            xs: 1.3,
            sm: 1.25,
            md: 1.2,
            lg: 1.15,
        },
        letterSpacing: '0%',
    },

    viewAll: {
        fontFamily: '"Red Hat Display", sans-serif',
        fontWeight: 700,
        fontSize: {
            xs: '13px',
            sm: '14px',
            md: '15px',
            lg: '16px',
        },
        lineHeight: {
            xs: 1.6,
            md: '28.8px',
        },
        letterSpacing: '0%',
    },

    eventCard: {
        title: {
            fontFamily: '"Red Hat Display", sans-serif',
            fontWeight: 600,
            fontSize: {
                xs: 16,
                sm: 14,
                md: 16,
                lg: 18,
            },
            lineHeight: 1.3,
        },

        description: {
            fontFamily: '"Red Hat Display", sans-serif',
            fontWeight: 400,
            fontSize: {
                xs: 13,
                sm: 12,
                md: 13,
                lg: 14,
            },
            lineHeight: 1.6,
        },

        meta: {
            fontFamily: '"Red Hat Display", sans-serif',
            fontWeight: 400,
            fontSize: {
                xs: 12,
                md: 13,
            },
        },

        price: {
            fontFamily: '"Red Hat Display", sans-serif',
            fontWeight: 600,
            fontSize: {
                xs: 14,
                md: 16,
            },
        },
    },
};

const innerSpace = spacing?.offeringsInnerDetail || {
    pagePx: {
        xs: 3,
        sm: 0,
        md: 5,
        lg: 2,
        xl: 1,
    },
    pagePt: {
        xs: 5,
        sm: 5,
        md: 8,
        lg: 10,
    },
    pagePb: {
        xs: 2,
        sm: 3,
        md: 4,
        lg: -2,
    },
    gridSpacing: {
        xs: 3,
        sm: 4,
        md: 5,
        lg: 6,
    },
    titleMb: {
        xs: 1.5,
        sm: 2,
        md: 2.5,
        lg: 3,
    },
    descriptionMb: {
        xs: 1.5,
        sm: 2,
        md: 2.5,
    },
    sidebarTop: {
        sm: 100,
    },
    headerRowMb: {
        xs: 4,
        sm: 3,
        md: 3,
    },
    eventCardPadding: {
        xs: 2,
        sm: 2,
    },
    eventCardHeight: {
        xs: 420,
        sm: 420,
        md: 460,
        lg: 480,
        xl: 520,
    },
    eventCardRadius: '10px',
    eventCardBorderWidth: '2px',
    eventImageHeight: {
        xs: 110,
        sm: 100,
        md: 180,
        lg: 220,
    },
    eventImageRadius: '10px',
    eventImageMb: 2,
    eventTitleMb: 1,
    eventDescriptionMb: 2,
    eventMetaMb: 1,
    eventPriceMb: 2,
    buttonStackSpacing: 1.5,
    buttonHeight: {
        xs: '38px',
        sm: '40px',
        md: '42px',
    },
    buttonFontSize: {
        xs: '10px',
        sm: '11px',
        md: '12px',
    },
};

// =====================================================
// ANIMATION VARIANTS
// =====================================================

const fadeInUp = {
    hidden: {
        opacity: 0,
        y: 30,
    },
    visible: {
        opacity: 1,
        y: 0,
    },
};

const fadeInLeft = {
    hidden: {
        opacity: 0,
        x: -40,
    },
    visible: {
        opacity: 1,
        x: 0,
    },
};

const fadeInRight = {
    hidden: {
        opacity: 0,
        x: 40,
    },
    visible: {
        opacity: 1,
        x: 0,
    },
};

const staggerContainer = {
    hidden: {
        opacity: 0,
    },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.1,
        },
    },
};

// =====================================================
// BUTTON STYLES
// =====================================================

const readMoreButtonSx = {
    flex: 1,
    width: '100%',
    minWidth: 0,
    height: '36px',
    px: 1,
    borderRadius: '10px',
    fontSize: '12px',
    fontWeight: weights.medium,
    fontFamily,
    color: '#fff',
    position: 'relative',
    overflow: 'hidden',
    background:
        'linear-gradient(105deg, #6BB9F1 0%, #80C5F5 100%)',
    border: '1px solid rgba(255,255,255,0.8)',
    boxShadow: '0 3px 8px rgba(33,150,243,0.15)',
    transition: 'all 0.3s ease',

    '&:hover': {
        background:
            'linear-gradient(105deg, #58AEEF 0%, #70BDF3 100%)',
        boxShadow: '0 8px 20px rgba(33,150,243,0.3)',
        transform: 'scale(1.03)',
    },
};

const bookNowButtonSx = {
    flex: 1,
    width: '100%',
    minWidth: 0,
    height: '36px',
    px: 1,
    borderRadius: '10px',
    fontSize: '12px',
    fontWeight: weights.medium,
    fontFamily,
    color: '#fff',
    position: 'relative',
    overflow: 'hidden',
    background:
        'linear-gradient(105deg, #80B8F5 0%, #1685E5 100%)',
    border: '1px solid rgba(255,255,255,0.8)',
    boxShadow: '0 3px 8px rgba(33,150,243,0.2)',
    transition: 'all 0.3s ease',

    '&:hover': {
        background:
            'linear-gradient(105deg, #69ADF0 0%, #0876D5 100%)',
        boxShadow: '0 8px 20px rgba(33,150,243,0.35)',
        transform: 'scale(1.03)',
    },
};

// =====================================================
// COMPONENT
// =====================================================

export default function OfferingsInnerDetail({ offeringData }) {
    const [offering, setOffering] = useState(null);

    const router = useRouter();

    useEffect(() => {
        if (offeringData) {
            setOffering(offeringData);
        } else {
            setOffering(null);
        }
    }, [offeringData]);

    if (!offering) return null;

    const event = offering.events_id || {};

    const eventSlug = event.eventSlug;

    const eventImage = event.image
        ? `${process.env.NEXT_PUBLIC_API_URL}/${event.image}`
        : '/placeholder.png';

    const eventPrice =
        event.ticket_sections?.[0]?.tickets?.[0]?.price;

    return (
        <MotionBox
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6 }}
        >
            <Box
                sx={{
                    px: innerSpace.pagePx,
                    pt: innerSpace.pagePt,
                    pb: innerSpace.pagePb,
                    width: '100%',
                    mx: 'auto',
                }}
            >
                <SiteContainer>
                    <Grid
                        container
                        spacing={innerSpace.gridSpacing}
                        alignItems="flex-start"
                    >
                        {/* LEFT CONTENT */}
                        <Grid
                            item
                            xs={12}
                            sm={6}
                            md={6}
                            lg={8}
                            xl={8}
                        >
                            {/* TITLE */}
                            <MotionBox
                                initial="hidden"
                                whileInView="visible"
                                viewport={{
                                    once: true,
                                    amount: 0.3,
                                }}
                                variants={fadeInUp}
                                transition={{ duration: 0.5 }}
                            >
                                <Typography
                                    sx={{
                                        ...innerType.title,
                                        fontFamily,
                                        color: innerColors.title,
                                        mb: innerSpace.titleMb,
                                        textAlign: {
                                            xs: 'center',
                                            sm: 'left',
                                        },
                                    }}
                                >
                                    {offering.title}
                                </Typography>
                            </MotionBox>

                            {/* DESCRIPTION */}
                            <MotionBox
                                initial="hidden"
                                whileInView="visible"
                                viewport={{
                                    once: true,
                                    amount: 0.2,
                                }}
                                variants={fadeInLeft}
                                transition={{
                                    duration: 0.6,
                                    delay: 0.1,
                                }}
                            >
                                <Box
                                    dangerouslySetInnerHTML={{
                                        __html:
                                            offering.long_description || '',
                                    }}
                                    sx={{
                                        ...innerType.description,
                                        fontFamily:
                                            '"Red Hat Display", sans-serif !important',
                                        fontWeight: '400 !important',
                                        fontSize: '16px !important',
                                        lineHeight: '28.8px !important',
                                        letterSpacing: '0% !important',
                                        color: '#444444 !important',
                                        mb: innerSpace.descriptionMb,

                                        '&, & *': {
                                            fontFamily:
                                                '"Red Hat Display", sans-serif !important',
                                            fontWeight: '400 !important',
                                            fontSize: '16px !important',
                                            lineHeight: '28.8px !important',
                                            letterSpacing: '0% !important',
                                            color: '#444444 !important',
                                        },

                                        '& ul': {
                                            pl: 0,
                                            listStyle: 'none',
                                            mb: 0,
                                        },

                                        '& li': {
                                            mb: 1,
                                            pl: '30px',
                                            position: 'relative',
                                            display: 'flex',
                                            alignItems: 'flex-start',
                                        },

                                        '& li:before': {
                                            content: '"✓"',
                                            position: 'absolute',
                                            left: 0,
                                            width: 22,
                                            height: 22,
                                            borderRadius: '50%',
                                            backgroundColor: `${innerColors.bulletBg} !important`,
                                            color: `${innerColors.bulletText} !important`,
                                            fontWeight: '700 !important',
                                            fontSize: '14px !important',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            flexShrink: 0,
                                        },

                                        '& strong, & b': {
                                            fontWeight: '700 !important',
                                            color: '#444444 !important',
                                        },

                                        '& p': {
                                            mb: 1.5,
                                        },

                                        '& br': {
                                            display: 'none',
                                        },
                                    }}
                                />
                            </MotionBox>
                        </Grid>

                        {/* RIGHT SIDEBAR */}
                        <Grid
                            item
                            xs={12}
                            sm={6}
                            md={6}
                            lg={4}
                            xl={4}
                            sx={{
                                position: {
                                    xs: 'relative',
                                    sm: 'sticky',
                                },
                                top: innerSpace.sidebarTop,
                                alignSelf: 'flex-start',
                            }}
                        >
                            {/* RELATED EVENTS HEADER */}
                            <MotionBox
                                initial="hidden"
                                whileInView="visible"
                                viewport={{
                                    once: true,
                                    amount: 0.2,
                                }}
                                variants={fadeInRight}
                                transition={{ duration: 0.5 }}
                            >
                                <Box
                                    sx={{
                                        width: '100%',
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        mb: innerSpace.headerRowMb,
                                    }}
                                >
                                    <Typography
                                        sx={{
                                            ...innerType.relatedEventsHeader,
                                            fontFamily,
                                            color:
                                                innerColors.relatedEventsTitle,
                                        }}
                                    >
                                        Related Events
                                    </Typography>

                                    <MotionTypography
                                        onClick={() =>
                                            router.push('/events')
                                        }
                                        whileHover={{
                                            scale: 1.05,
                                            color: innerColors.viewAllHover,
                                        }}
                                        whileTap={{ scale: 0.95 }}
                                        sx={{
                                            ...innerType.viewAll,
                                            fontFamily,
                                            color: innerColors.viewAll,
                                            cursor: 'pointer',
                                            textDecoration: 'underline',
                                            textDecorationColor:
                                                innerColors.viewAll,
                                            textUnderlineOffset: '4px',
                                            transition: 'all 0.2s ease',

                                            '&:hover': {
                                                opacity: 0.8,
                                                textDecorationThickness:
                                                    '2px',
                                            },
                                        }}
                                    >
                                        View All
                                    </MotionTypography>
                                </Box>
                            </MotionBox>

                            {/* EVENT CARD */}
                            <MotionCard
                                initial="hidden"
                                whileInView="visible"
                                viewport={{
                                    once: true,
                                    amount: 0.2,
                                }}
                                variants={fadeInRight}
                                transition={{
                                    duration: 0.6,
                                    delay: 0.15,
                                }}
                                sx={{
                                    p: 2,

                                    // Gradient border and background
                                    border: '2px solid transparent',
                                    borderRadius: '16px',
                                    background: `
                                        linear-gradient(100deg, #50B0F0 0%, #80B8F5 50%, #BFC3FA 100%) padding-box,
                                        linear-gradient(105.94deg, #FFFFFF 2.2%, rgba(255, 255, 255, 0.1) 100%) border-box
                                    `,

                                    // Glass effect
                                    backdropFilter: 'blur(135.8px)',
                                    WebkitBackdropFilter: 'blur(135.8px)',

                                    // Box shadow
                                    boxShadow: '0px 4px 7.3px 1px #0000001A',

                                    display: 'flex',
                                    flexDirection: 'column',
                                    position: 'relative',
                                    overflow: 'hidden',
                                    width: '100%',
                                    height: '100%',

                                    transition:
                                        'transform 0.3s ease, box-shadow 0.3s ease',

                                    '&:hover': {
                                        transform: 'translateY(-6px)',
                                        boxShadow:
                                            '0px 8px 20px rgba(0, 0, 0, 0.15)',
                                    },
                                }}
                            >
                                {/* IMAGE */}
                                <Box
                                    sx={{
                                        height: '200px',
                                        minHeight: '200px',
                                        borderRadius: '12px',
                                        overflow: 'hidden',
                                        mb: 2,
                                        background: '#fff',
                                        flexShrink: 0,
                                    }}
                                >
                                    <Box
                                        component="img"
                                        src={eventImage}
                                        alt={event.event_name || ''}
                                        sx={{
                                            width: '100%',
                                            height: '100%',
                                            objectFit: 'cover',
                                            transition:
                                                'transform 0.5s ease',

                                            '&:hover': {
                                                transform: 'scale(1.05)',
                                            },
                                        }}
                                    />
                                </Box>

                                {/* CONTENT */}
                                <MotionBox
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true }}
                                    variants={staggerContainer}
                                    sx={{
                                        flex: 1,
                                        display: 'flex',
                                        flexDirection: 'column',
                                    }}
                                >
                                    {/* TITLE */}
                                    <MotionTypography
                                        variants={fadeInUp}
                                        transition={{ duration: 0.4 }}
                                        sx={{
                                            fontFamily,
                                            fontWeight: weights.bold,
                                            fontSize: {
                                                xs: '16px',
                                                md: '22px',
                                            },
                                            color: '#fff',
                                            mb: 1,
                                            minHeight: '48px',
                                            display: '-webkit-box',
                                            WebkitLineClamp: 2,
                                            WebkitBoxOrient: 'vertical',
                                            overflow: 'hidden',
                                        }}
                                    >
                                        {event.event_name}
                                    </MotionTypography>

                                    {/* DESCRIPTION */}
                                    <MotionTypography
                                        variants={fadeInUp}
                                        transition={{
                                            duration: 0.4,
                                            delay: 0.1,
                                        }}
                                        sx={{
                                            fontFamily,
                                            fontWeight: weights.regular,
                                            fontSize: {
                                                xs: '12px',
                                                md: '15px',
                                            },
                                            lineHeight: 1.6,
                                            color: 'rgba(255,255,255,0.95)',
                                            mb: 2,
                                            display: '-webkit-box',
                                            WebkitLineClamp: 3,
                                            WebkitBoxOrient: 'vertical',
                                            overflow: 'hidden',
                                        }}
                                    >
                                        {event.event_description}
                                    </MotionTypography>

                                    {/* TIME */}
                                    <MotionTypography
                                        variants={fadeInUp}
                                        transition={{
                                            duration: 0.4,
                                            delay: 0.15,
                                        }}
                                        sx={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: 1,
                                            color: 'rgba(255,255,255,0.95)',
                                            fontFamily,
                                            fontSize: {
                                                xs: '12px',
                                                md: '16px',
                                            },
                                            mb: 1,
                                        }}
                                    >
                                        <AccessTimeIcon
                                            sx={{
                                                fontSize: 22,
                                                flexShrink: 0,
                                            }}
                                        />

                                        {event.start_date
                                            ? new Date(
                                                event.start_date
                                            ).toLocaleDateString()
                                            : ''}

                                        {event.start_time
                                            ? ` @ ${event.start_time}`
                                            : ''}
                                    </MotionTypography>

                                    {/* LOCATION */}
                                    <MotionTypography
                                        variants={fadeInUp}
                                        transition={{
                                            duration: 0.4,
                                            delay: 0.2,
                                        }}
                                        sx={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: 1,
                                            color: 'rgba(255,255,255,0.95)',
                                            fontFamily,
                                            fontSize: {
                                                xs: '12px',
                                                md: '16px',
                                            },
                                            mb: 1,
                                        }}
                                    >
                                        <LocationOnIcon
                                            sx={{
                                                fontSize: 22,
                                                flexShrink: 0,
                                            }}
                                        />

                                        {event.location_type === 'venue'
                                            ? 'In person'
                                            : event.location_type === 'online'
                                                ? 'Online Live'
                                                : 'Hybrid'}
                                    </MotionTypography>

                                    {/* TIMEZONE */}
                                    <MotionTypography
                                        variants={fadeInUp}
                                        transition={{
                                            duration: 0.4,
                                            delay: 0.25,
                                        }}
                                        sx={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: 1,
                                            color: 'rgba(255,255,255,0.95)',
                                            fontFamily,
                                            fontSize: {
                                                xs: '12px',
                                                md: '16px',
                                            },
                                            mb: 2,
                                        }}
                                    >
                                        <LanguageIcon
                                            sx={{
                                                fontSize: 22,
                                                flexShrink: 0,
                                            }}
                                        />

                                        {event.timezone ||
                                            'IST (GMT +5:30)'}
                                    </MotionTypography>

                                    {/* PRICE */}
                                    <MotionTypography
                                        variants={fadeInUp}
                                        transition={{
                                            duration: 0.4,
                                            delay: 0.3,
                                        }}
                                        sx={{
                                            fontFamily,
                                            fontWeight: weights.semibold,
                                            fontSize: {
                                                xs: '14px',
                                                md: '22px',
                                            },
                                            color: '#fff',
                                            mb: 2,
                                            mt: 'auto',
                                        }}
                                    >
                                        {eventPrice
                                            ? `INR ₹ ${eventPrice}`
                                            : 'Free'}
                                    </MotionTypography>

                                    {/* BUTTONS */}
                                    <Box
                                        sx={{
                                            width: '100%',
                                            mt: 'auto',
                                        }}
                                    >
                                        <Box
                                            sx={{
                                                display: 'flex',
                                                flexDirection: 'row',
                                                alignItems: 'center',
                                                width: '100%',
                                                gap: 1.5,
                                            }}
                                        >
                                            {/* READ MORE */}
                                            <EventButton
                                                onClick={() => {
                                                    if (eventSlug) {
                                                        router.push(
                                                            `/events/${eventSlug}`
                                                        );
                                                    }
                                                }}
                                                sx={{
                                                    ...readMoreButtonSx,

                                                    fontFamily: '"Red Hat Display", sans-serif',
                                                    fontWeight: 600,
                                                    fontSize: '18px',
                                                    fontStyle: 'normal',

                                                    border: '2px solid transparent',
                                                    borderRadius: '10px',

                                                    background: `
                                                        linear-gradient(105deg, #6BB9F1 0%, #80C5F5 100%) padding-box,
                                                        linear-gradient(122.64deg, #FFFFFF 20.34%, #95C4FF 103.19%) border-box
                                                    `,

                                                    '&:hover': {
                                                        background: `
                                                            linear-gradient(105deg, #58AEEF 0%, #70BDF3 100%) padding-box,
                                                            linear-gradient(122.64deg, #FFFFFF 20.34%, #95C4FF 103.19%) border-box
                                                        `,
                                                        boxShadow:
                                                            '0 8px 20px rgba(33,150,243,0.3)',
                                                        transform: 'scale(1.03)',
                                                    },
                                                }}
                                            >
                                                Read More
                                            </EventButton>

                                            {/* BOOK NOW */}
                                            <EventButton
                                                onClick={() => {
                                                    if (eventSlug) {
                                                        router.push(
                                                            `/events/payment/${eventSlug}`
                                                        );
                                                    }
                                                }}
                                                sx={{
                                                    ...readMoreButtonSx,

                                                    fontFamily: '"Red Hat Display", sans-serif',
                                                    fontWeight: 600,
                                                    fontSize: '18px',
                                                    fontStyle: 'normal',

                                                    border: '2px solid transparent',
                                                    borderRadius: '10px',

                                                    background: `
                                                        linear-gradient(105deg, #95C4FF 0%, #087EDF 100%) padding-box,
                                                        linear-gradient(122.64deg, #FFFFFF 20.34%, #95C4FF 103.19%) border-box
                                                    `,

                                                    '&:hover': {
                                                        background: `
                                                            linear-gradient(105deg, #69ADF0 0%, #0876D5 100%) padding-box,
                                                            linear-gradient(122.64deg, #FFFFFF 20.34%, #95C4FF 103.19%) border-box
                                                        `,
                                                        boxShadow:
                                                            '0 8px 20px rgba(33,150,243,0.3)',
                                                        transform: 'scale(1.03)',
                                                    },
                                                }}
                                            >
                                                Book Now
                                            </EventButton>
                                        </Box>
                                    </Box>
                                </MotionBox>
                            </MotionCard>
                        </Grid>
                    </Grid>
                </SiteContainer>
            </Box>
        </MotionBox>
    );
}
