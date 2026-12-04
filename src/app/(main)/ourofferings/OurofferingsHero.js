
'use client';

import { Box, Typography } from '@mui/material';
import Image from 'next/image';
import { motion } from 'framer-motion';

export const OurofferingsHero = () => {
    return (
        <Box
            sx={{
                backgroundColor: '#D6D6D6',
                mb: { xs: 2, sm: 4, md: 6 },
            }}
        >
            {/* Main Hero */}
            <motion.div
                initial={{ opacity: 0, y: 40, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                    duration: 0.8,
                    ease: [0.22, 1, 0.36, 1],
                    delay: 0.1,
                }}
                style={{
                    position: 'relative',
                    width: '100%',
                    overflow: 'hidden',
                }}
            >
                <Box
                    sx={{
                        position: 'relative',
                        width: '100%',
                        aspectRatio: {
                            xs: '16 / 10',
                            sm: '16 / 12',
                            md: '16 / 5',
                            lg: '16 / 6',
                        },
                        minHeight: {
                            xs: 280,
                            sm: 320,
                            md: 300,
                            lg: 380,
                        },
                        overflow: 'hidden',
                        boxShadow: '0px 4px 4.6px 0px #00000040',
                    }}
                >
                    {/* Background Image */}
                    <motion.div
                        initial={{ scale: 1.1 }}
                        animate={{ scale: 1 }}
                        transition={{
                            duration: 1.2,
                            ease: 'easeOut',
                            delay: 0.2,
                        }}
                        style={{
                            position: 'absolute',
                            inset: 0,
                            width: '100%',
                            height: '100%',
                        }}
                    >
                        <Image
                            src="/hero/offerings.png"
                            alt="Our Offerings - Authentic Relating"
                            fill
                            priority
                            sizes="100vw"
                            style={{
                                objectFit: 'cover',
                                objectPosition: 'center',
                            }}
                        />
                    </motion.div>

                    {/* Bottom Image Overlay */}
                    <Box
                        sx={{
                            position: 'absolute',
                            inset: 0,
                            background:
                                'linear-gradient(180deg, rgba(0,0,0,0) 60%, rgba(0,0,0,0.2) 100%)',
                            zIndex: 1,
                            pointerEvents: 'none',
                        }}
                    />

                    {/* Left Side Heading - Moved Down */}
                    <Box
                        sx={{
                            position: 'absolute',
                            top: {
                                xs: '90%',
                                sm: '90%',
                                md: '80%',
                                lg: '85%',
                            },
                            left: {
                                xs: '2%',
                                sm: '2%',
                                md: '2%',
                                lg: '2%',
                            },
                            transform: 'translateY(-50%)',
                            zIndex: 2,
                            maxWidth: {
                                xs: '90%',
                                sm: '80%',
                                md: '70%',
                            },
                            px: {
                                xs: 2,
                                sm: 3,
                                md: 4,
                                lg: 0,
                            },
                            py: {
                                xs: 1.5,
                                sm: 2,
                                md: 2.5,
                                lg: 3,
                            },
                            borderRadius: '4px',
                        }}
                    >
                        <motion.div
                            initial={{ opacity: 0, x: -40 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                                duration: 0.8,
                                delay: 0.5,
                                ease: 'easeOut',
                            }}
                        >
                            <Typography
                                component="h1"
                                sx={{
                                    fontFamily: '"Red Hat Display", sans-serif',
                                    fontWeight: 700,
                                    fontStyle: 'normal',
                                    fontSize: {
                                        xs: '28px',
                                        sm: '42px',
                                        md: '46px',
                                        lg: '58px',
                                        xl: '70px',
                                    },
                                    lineHeight: '100%',
                                    letterSpacing: '0%',
                                    color: '#ffffff',
                                    whiteSpace: 'nowrap',
                                }}
                            >
                                Our Offerings
                            </Typography>
                        </motion.div>
                    </Box>

                    {/* Decorative Shine */}
                    <motion.div
                        initial={{ opacity: 0, x: '-100%' }}
                        animate={{ opacity: 0.3, x: '100%' }}
                        transition={{
                            duration: 1.5,
                            ease: 'easeInOut',
                            delay: 0.5,
                        }}
                        style={{
                            position: 'absolute',
                            inset: 0,
                            background:
                                'linear-gradient(to right, transparent, rgba(255,255,255,0.1), transparent)',
                            zIndex: 3,
                            pointerEvents: 'none',
                        }}
                    />
                </Box>
            </motion.div>
        </Box>
    );
};
