import React from "react";
import { Container, Typography, Button, Box, Card, CardContent } from "@mui/material";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import BugReportIcon from '@mui/icons-material/BugReport';
import DashboardIcon from '@mui/icons-material/Dashboard';
import GroupIcon from '@mui/icons-material/Group';
import AnalyticsIcon from '@mui/icons-material/Analytics';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import InfoIcon from '@mui/icons-material/Info';

export default function LandingPage() {
  const features = [
    {
      title: "Bug Tracking",
      desc: "Report, assign, and monitor software issues in real-time with powerful tracking tools.",
      image: "https://cdn-icons-png.flaticon.com/512/1055/1055687.png"
    },
    {
      title: "Team Dashboard",
      desc: "Centralized workspace for developers, testers, and admins to collaborate effectively.",
      image: "https://cdn-icons-png.flaticon.com/512/2920/2920277.png"
    },
    {
      title: "Team Collaboration",
      desc: "Seamless communication with real-time updates, notifications, and team management.",
      image: "https://cdn-icons-png.flaticon.com/512/1534/1534938.png"
    },
    {
      title: "Analytics & Reports",
      desc: "Comprehensive insights with visual metrics, progress tracking, and detailed reports.",
      image: "https://cdn-icons-png.flaticon.com/512/2920/2920349.png"
    }
  ];

  return (
    <Box sx={{ 
      width: "100%", 
      minHeight: "100vh", 
      margin: 0, 
      padding: 0, 
      overflow: "hidden" 
    }}>
      {/* Hero Section */}
      <Box
        sx={{
          minHeight: "100vh",
          position: "relative",
          display: "flex",
          alignItems: "center",
          background: "linear-gradient(135deg, #14B8A6 0%, #0891B2 50%, #06B6D4 100%)",
          overflow: "hidden",
          "&::before": {
            content: '""',
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "radial-gradient(circle at 20% 80%, rgba(255,255,255,0.1) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255,255,255,0.1) 0%, transparent 50%), radial-gradient(circle at 40% 40%, rgba(6, 182, 212, 0.1) 0%, transparent 50%)",
            animation: "float 6s ease-in-out infinite"
          },
          "@keyframes float": {
            "0%, 100%": { transform: "translateY(0px)" },
            "50%": { transform: "translateY(-10px)" }
          }
        }}
      >
        {/* Floating Geometric Shapes */}
        <Box sx={{
          position: "absolute",
          top: "10%",
          left: "5%",
          width: "100px",
          height: "100px",
          background: "linear-gradient(45deg, rgba(255,255,255,0.1), rgba(6, 182, 212, 0.1))",
          borderRadius: "50%",
          animation: "float 8s ease-in-out infinite",
          filter: "blur(1px)"
        }} />
        <Box sx={{
          position: "absolute",
          top: "60%",
          right: "8%",
          width: "80px",
          height: "80px",
          background: "linear-gradient(45deg, rgba(255,255,255,0.08), rgba(20, 184, 166, 0.08))",
          borderRadius: "20px",
          animation: "float 6s ease-in-out infinite reverse",
          transform: "rotate(45deg)"
        }} />
        <Box sx={{
          position: "absolute",
          top: "20%",
          right: "15%",
          width: "60px",
          height: "60px",
          border: "2px solid rgba(255,255,255,0.1)",
          borderRadius: "50%",
          animation: "float 10s ease-in-out infinite"
        }} />
        
        <Container maxWidth="lg" sx={{ position: "relative", zIndex: 2 }}>
          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap" }}>
            
            {/* Left Side (Text) */}
            <Box sx={{ flex: 1, minWidth: "300px", pr: { md: 6, xs: 0 } }}>
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <Typography
                  variant="h1"
                  sx={{
                    color: "white",
                    fontWeight: "bold",
                    mb: 3,
                    fontSize: { xs: "2.5rem", md: "3.8rem" },
                    textShadow: "2px 2px 6px rgba(0,0,0,0.7)"
                  }}
                >
                  Track Bugs.<br />
                  Build Better.<br />
                  Ship Faster.
                </Typography>
                
                <Typography
                  variant="h5"
                  sx={{
                    color: "white",
                    mb: 4,
                    opacity: 0.95,
                    textShadow: "1px 1px 3px rgba(0,0,0,0.6)",
                    lineHeight: 1.5
                  }}
                >
                  The ultimate bug tracking platform for development teams. 
                  Streamline your workflow and deliver quality software faster.
                </Typography>

                {/* Buttons */}
                <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", mb: 4 }}>
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button
                      component={Link}
                      to="/signup"
                      variant="contained"
                      size="large"
                      startIcon={<PlayArrowIcon />}
                      sx={{
                        background: "linear-gradient(145deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.85) 100%)",
                        backdropFilter: "blur(10px)",
                        color: "#14B8A6",
                        px: 5,
                        py: 2.5,
                        fontSize: "1.2rem",
                        fontWeight: "bold",
                        textTransform: "none",
                        borderRadius: "50px",
                        border: "1px solid rgba(255,255,255,0.2)",
                        boxShadow: "0 8px 32px rgba(0,0,0,0.1), inset 0 1px 0 rgba(255,255,255,0.5)",
                        position: "relative",
                        overflow: "hidden",
                        "&::before": {
                          content: '""',
                          position: "absolute",
                          top: 0,
                          left: "-100%",
                          width: "100%",
                          height: "100%",
                          background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)",
                          transition: "left 0.5s ease"
                        },
                        "&:hover": {
                          background: "linear-gradient(145deg, rgba(255,255,255,1) 0%, rgba(248,250,252,0.95) 100%)",
                          boxShadow: "0 12px 40px rgba(20, 184, 166, 0.3), inset 0 1px 0 rgba(255,255,255,0.8)",
                          transform: "translateY(-2px)",
                          "&::before": {
                            left: "100%"
                          }
                        },
                        transition: "all 0.3s ease"
                      }}
                    >
                      Get Started
                    </Button>
                  </motion.div>

                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button
                      component={Link}
                      to="/about"
                      variant="outlined"
                      size="large"
                      startIcon={<InfoIcon />}
                      sx={{
                        color: "white",
                        background: "rgba(255,255,255,0.1)",
                        backdropFilter: "blur(10px)",
                        borderColor: "rgba(255,255,255,0.3)",
                        border: "2px solid rgba(255,255,255,0.3)",
                        px: 5,
                        py: 2.5,
                        fontSize: "1.2rem",
                        fontWeight: "bold",
                        textTransform: "none",
                        borderRadius: "50px",
                        boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
                        position: "relative",
                        overflow: "hidden",
                        "&::before": {
                          content: '""',
                          position: "absolute",
                          top: 0,
                          left: 0,
                          right: 0,
                          bottom: 0,
                          background: "linear-gradient(45deg, rgba(255,255,255,0.1), rgba(255,255,255,0.2))",
                          opacity: 0,
                          transition: "opacity 0.3s ease"
                        },
                        "&:hover": {
                          borderColor: "rgba(255,255,255,0.8)",
                          background: "rgba(255,255,255,0.2)",
                          boxShadow: "0 12px 40px rgba(255,255,255,0.2)",
                          transform: "translateY(-2px)",
                          "&::before": {
                            opacity: 1
                          }
                        },
                        transition: "all 0.3s ease"
                      }}
                    >
                      Learn More
                    </Button>
                  </motion.div>
                </Box>
              </motion.div>
            </Box>

            {/* Right Side (Image) */}
            <Box
              sx={{
                flex: 1,
                minWidth: "300px",
                display: "flex",
                justifyContent: "center",
                mt: { xs: 4, md: 0 }
              }}
            >
              <motion.img
                src="https://media.istockphoto.com/id/2193229202/photo/smiling-black-programmer-talking-to-her-colleague-late-in-the-office.webp?a=1&b=1&s=612x612&w=0&k=20&c=jghUkjZHRU2HQ7P3SZQU4X64v_rkTdFKNgPkWzMSQYo="
                alt="Programmer working"
                style={{
                  width: "100%",
                  maxWidth: "600px",
                  borderRadius: "20px",
                  boxShadow: "0 12px 40px rgba(0,0,0,0.5)",
                  border: "4px solid rgba(255,255,255,0.2)"
                }}
                initial={{ opacity: 0, x: 60, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ duration: 1 }}
whileHover={{ scale: 1.02 }}
              />
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Features Section */}
      <Box sx={{ 
        py: 10, 
        background: "linear-gradient(135deg, #2D2D2D 0%, #1A1A1A 50%, #0F0F0F 100%)",
        position: "relative",
        "&::before": {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: "radial-gradient(circle at 25% 25%, rgba(20, 184, 166, 0.05) 0%, transparent 50%), radial-gradient(circle at 75% 75%, rgba(6, 182, 212, 0.05) 0%, transparent 50%)",
          animation: "pulse 4s ease-in-out infinite alternate"
        },
        "@keyframes pulse": {
          "0%": { opacity: 0.5 },
          "100%": { opacity: 1 }
        }
      }}>
        <Container maxWidth="lg">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Typography
              variant="h2"
              textAlign="center"
              sx={{ color: "white", fontWeight: "bold", mb: 2 }}
            >
              Why Choose BugAnalyzer?
            </Typography>
            <Typography
              variant="h6"
              textAlign="center"
              sx={{
                color: "#8c8c8c",
                mb: 6,
                maxWidth: 600,
                mx: "auto"
              }}
            >
              Powerful features designed for modern development teams
            </Typography>
          </motion.div>

          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 4, justifyContent: "center" }}>
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
whileHover={{ scale: 1.02 }}
              >
                <Card
                  sx={{
                    width: 280,
                    height: 250,
                    background: "linear-gradient(145deg, #ffffff 0%, #f8fafc 100%)",
                    color: "#1F2937",
                    border: "2px solid transparent",
                    borderRadius: "20px",
                    cursor: "pointer",
                    position: "relative",
                    overflow: "hidden",
                    boxShadow: "0 10px 30px rgba(0, 0, 0, 0.1), 0 1px 8px rgba(0, 0, 0, 0.06)",
                    "&::before": {
                      content: '""',
                      position: "absolute",
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      background: "linear-gradient(145deg, rgba(20, 184, 166, 0.05) 0%, rgba(6, 182, 212, 0.05) 100%)",
                      opacity: 0,
                      transition: "opacity 0.3s ease",
                      zIndex: 0
                    },
                    "&:hover": {
                      background: "linear-gradient(145deg, #ffffff 0%, #f0fdfa 100%)",
                      borderColor: "#14B8A6",
                      boxShadow: "0 20px 40px rgba(20, 184, 166, 0.15), 0 8px 16px rgba(20, 184, 166, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.6)",
                      transform: "translateY(-8px) scale(1.02)",
                      "&::before": {
                        opacity: 1
                      }
                    },
                    "&:hover .card-image": {
                      transform: "scale(1.1) rotate(5deg)",
                      filter: "brightness(1.1) saturate(1.2)"
                    },
                    "&:hover .card-title": {
                      color: "#14B8A6"
                    },
                    transition: "all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)"
                  }}
                >
                  <CardContent sx={{ p: 4, textAlign: "center", display: "flex", flexDirection: "column", height: "100%", position: "relative", zIndex: 1 }}>
                    <Box sx={{ 
                      mb: 3, 
                      height: "70px", 
                      display: "flex", 
                      alignItems: "center", 
                      justifyContent: "center",
                      background: "linear-gradient(135deg, rgba(20, 184, 166, 0.1) 0%, rgba(6, 182, 212, 0.1) 100%)",
                      borderRadius: "50%",
                      width: "70px",
                      height: "70px",
                      mx: "auto",
                      position: "relative",
                      "&::after": {
                        content: '""',
                        position: "absolute",
                        top: "-2px",
                        left: "-2px",
                        right: "-2px",
                        bottom: "-2px",
                        background: "linear-gradient(135deg, #14B8A6, #06B6D4)",
                        borderRadius: "50%",
                        opacity: 0,
                        zIndex: -1,
                        transition: "opacity 0.3s ease"
                      }
                    }}>
                      <img 
                        src={feature.image} 
                        alt={feature.title}
                        className="card-image"
                        style={{
                          width: "35px",
                          height: "35px",
                          objectFit: "contain",
                          transition: "all 0.3s ease",
                          filter: "brightness(0.8)"
                        }}
                      />
                    </Box>
                    <Typography 
                      variant="h6" 
                      gutterBottom 
                      fontWeight="bold" 
                      className="card-title"
                      sx={{ 
                        color: "#1F2937",
                        mb: 2,
                        transition: "color 0.3s ease",
                        fontSize: "1.1rem"
                      }}
                    >
                      {feature.title}
                    </Typography>
                    <Typography 
                      variant="body2" 
                      sx={{ 
                        color: "#6B7280", 
                        flexGrow: 1,
                        lineHeight: 1.6,
                        fontSize: "0.9rem"
                      }}
                    >
                      {feature.desc}
                    </Typography>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </Box>
        </Container>
      </Box>

      {/* CTA Section */}
      <Box
        sx={{
          py: 10,
          background: "linear-gradient(135deg, #14B8A6 0%, #0891B2 50%, #06B6D4 100%)",
          textAlign: "center",
          position: "relative",
          "&::before": {
            content: '""',
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.1) 0%, transparent 70%)",
            animation: "glow 3s ease-in-out infinite alternate"
          },
          "@keyframes glow": {
            "0%": { opacity: 0.5, transform: "scale(1)" },
            "100%": { opacity: 1, transform: "scale(1.05)" }
          }
        }}
      >
        <Container maxWidth="md">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <Typography
              variant="h2"
              sx={{ color: "white", fontWeight: "bold", mb: 3 }}
            >
              Ready to Transform Your Development Process?
            </Typography>
            <Typography
              variant="h6"
              sx={{
                color: "rgba(255,255,255,0.9)",
                mb: 4,
                maxWidth: 500,
                mx: "auto"
              }}
            >
              Join thousands of teams already using BugAnalyzer to build better software
            </Typography>
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button
                component={Link}
                to="/signup"
                variant="contained"
                size="large"
                sx={{
                  background: "linear-gradient(145deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.9) 100%)",
                  backdropFilter: "blur(15px)",
                  color: "#14B8A6",
                  px: 8,
                  py: 3,
                  fontSize: "1.4rem",
                  fontWeight: "bold",
                  textTransform: "none",
                  borderRadius: "50px",
                  border: "2px solid rgba(255,255,255,0.3)",
                  boxShadow: "0 15px 35px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.6)",
                  position: "relative",
                  overflow: "hidden",
                  "&::before": {
                    content: '""',
                    position: "absolute",
                    top: "-50%",
                    left: "-50%",
                    width: "200%",
                    height: "200%",
                    background: "conic-gradient(from 0deg, transparent, rgba(20, 184, 166, 0.3), transparent)",
                    animation: "rotate 3s linear infinite",
                    zIndex: -1
                  },
                  "&::after": {
                    content: '""',
                    position: "absolute",
                    top: "2px",
                    left: "2px",
                    right: "2px",
                    bottom: "2px",
                    background: "linear-gradient(145deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.9) 100%)",
                    borderRadius: "48px",
                    zIndex: -1
                  },
                  "&:hover": {
                    background: "linear-gradient(145deg, rgba(255,255,255,1) 0%, rgba(248,250,252,0.95) 100%)",
                    boxShadow: "0 20px 50px rgba(20, 184, 166, 0.4), inset 0 1px 0 rgba(255,255,255,0.8)",
                    transform: "translateY(-3px) scale(1.05)"
                  },
                  "@keyframes rotate": {
                    "0%": { transform: "rotate(0deg)" },
                    "100%": { transform: "rotate(360deg)" }
                  },
                  transition: "all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)"
                }}
              >
                Start Free Trial
              </Button>
            </motion.div>
          </motion.div>
        </Container>
      </Box>

      {/* Footer */}
      <Box sx={{ py: 4, background: "linear-gradient(135deg, #1A1A1A 0%, #0D0D0D 100%)", borderTop: "1px solid #333" }}>
        <Container maxWidth="lg">
          <Typography
            variant="body2"
            textAlign="center"
            sx={{ color: "#8c8c8c" }}
          >
            © 2024 BugAnalyzer. All rights reserved. | Privacy Policy | Terms of Service
          </Typography>
        </Container>
      </Box>
    </Box>
  );
}
