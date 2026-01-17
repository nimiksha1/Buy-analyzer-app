import React from "react";
import { Container, Typography, Box, Card, CardContent, Grid, Avatar, Button } from "@mui/material";
import { motion } from "framer-motion";
import BugReportIcon from '@mui/icons-material/BugReport';
import GroupIcon from '@mui/icons-material/Group';
import SpeedIcon from '@mui/icons-material/Speed';
import SecurityIcon from '@mui/icons-material/Security';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import StarIcon from '@mui/icons-material/Star';
import FormatQuoteIcon from '@mui/icons-material/FormatQuote';
import { Link } from "react-router-dom";

export default function About() {
  const stats = [
    { number: "50K+", label: "Bugs Resolved", icon: <BugReportIcon /> },
    { number: "1,200+", label: "Active Teams", icon: <GroupIcon /> },
    { number: "99.9%", label: "Uptime", icon: <SpeedIcon /> },
    { number: "24/7", label: "Support", icon: <SupportAgentIcon /> }
  ];

  const values = [
    {
      title: "Quality First",
      desc: "We believe in delivering bug-free software through systematic tracking and resolution.",
      icon: <SecurityIcon sx={{ fontSize: 40 }} />
    },
    {
      title: "Team Collaboration",
      desc: "Fostering seamless communication between developers, testers, and project managers.",
      icon: <GroupIcon sx={{ fontSize: 40 }} />
    },
    {
      title: "Continuous Improvement",
      desc: "Constantly evolving our platform based on user feedback and industry best practices.",
      icon: <TrendingUpIcon sx={{ fontSize: 40 }} />
    },
    {
      title: "Developer-Focused",
      desc: "Built by developers who understand the pain points of traditional bug tracking systems.",
      icon: <BugReportIcon sx={{ fontSize: 40 }} />
    }
  ];

  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Lead Developer at TechCorp",
      content: "BugAnalyzer transformed how our team handles quality assurance. We've reduced bug resolution time by 60% and improved our release confidence significantly.",
      rating: 5
    },
    {
      name: "Michael Rodriguez",
      role: "QA Manager at StartupXYZ",
      content: "The role-based dashboards are game-changing. Each team member gets exactly what they need without the clutter. It's intuitive and powerful.",
      rating: 5
    },
    {
      name: "Emily Johnson",
      role: "Project Manager at DevStudio",
      content: "Finally, a bug tracking tool that doesn't get in the way. The real-time analytics help us make data-driven decisions and keep projects on track.",
      rating: 5
    }
  ];

  const team = [
    {
      name: "Alex Thompson",
      role: "Founder & CEO",
      bio: "Former senior developer with 10+ years in software quality assurance"
    },
    {
      name: "Priya Patel",
      role: "CTO",
      bio: "Ex-Google engineer passionate about developer productivity tools"
    },
    {
      name: "David Kim",
      role: "Head of Product",
      bio: "Product strategist focused on user experience and workflow optimization"
    }
  ];

  return (
    <Box sx={{ width: "100%", minHeight: "100vh" }}>
      {/* Hero Section */}
      <Box sx={{
        py: 12,
        background: "linear-gradient(135deg, #14B8A6 0%, #0891B2 50%, #06B6D4 100%)",
        position: "relative",
        overflow: "hidden",
        "&::before": {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: "radial-gradient(circle at 30% 70%, rgba(255,255,255,0.1) 0%, transparent 50%)"
        }
      }}>
        <Container maxWidth="lg" sx={{ position: "relative", zIndex: 2 }}>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Typography
              variant="h2"
              textAlign="center"
              sx={{
                color: "white",
                fontWeight: "bold",
                mb: 3,
                fontSize: { xs: "2.5rem", md: "3.5rem" },
                textShadow: "2px 2px 6px rgba(0,0,0,0.3)"
              }}
            >
              We're on a mission to eliminate software bugs
            </Typography>
            <Typography
              variant="h5"
              textAlign="center"
              sx={{
                color: "rgba(255,255,255,0.9)",
                mb: 6,
                maxWidth: 800,
                mx: "auto",
                lineHeight: 1.6
              }}
            >
              Born from frustration with clunky bug tracking tools, BugAnalyzer empowers teams to ship quality software faster.
            </Typography>
          </motion.div>
        </Container>
      </Box>

      {/* Our Story Section */}
      <Box sx={{ py: 12, background: "#000000" }}>
        <Container maxWidth="lg">
          <Grid container spacing={8} alignItems="center">
            <Grid item xs={12} md={6}>
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <Typography variant="h3" fontWeight="bold" sx={{ mb: 4, color: "white" }}>
                  Our Story
                </Typography>
                <Typography variant="body1" sx={{ mb: 4, color: "rgba(255,255,255,0.8)", lineHeight: 1.8, fontSize: "1.1rem" }}>
                  It started in 2022 when our founder, Alex Thompson, was leading a development team at a fast-growing startup. 
                  Despite using popular bug tracking tools, the team was drowning in inefficient workflows, missed bugs, and 
                  communication breakdowns.
                </Typography>
                <Typography variant="body1" sx={{ mb: 4, color: "rgba(255,255,255,0.8)", lineHeight: 1.8, fontSize: "1.1rem" }}>
                  "We were spending more time managing our bug tracker than actually fixing bugs," Alex recalls. 
                  That's when the idea for BugAnalyzer was born - a tool designed by developers, for developers, 
                  that actually makes bug tracking enjoyable.
                </Typography>
                <Typography variant="body1" sx={{ color: "rgba(255,255,255,0.8)", lineHeight: 1.8, fontSize: "1.1rem" }}>
                  Today, we're proud to serve over 1,200 teams worldwide, helping them ship better software with confidence.
                </Typography>
              </motion.div>
            </Grid>
            <Grid item xs={12} md={6}>
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <Box sx={{
                  background: "linear-gradient(145deg, #f8fafc 0%, #e2e8f0 100%)",
                  borderRadius: "20px",
                  p: 6,
                  textAlign: "center",
                  boxShadow: "0 20px 40px rgba(0,0,0,0.1)"
                }}>
                  <Typography variant="h4" fontWeight="bold" sx={{ mb: 2, color: "#14B8A6" }}>
                    2+ Years
                  </Typography>
                  <Typography variant="body1" sx={{ color: "#6B7280", mb: 4 }}>
                    of continuous innovation and growth
                  </Typography>
                  <Box sx={{ display: "flex", justifyContent: "space-around", mt: 4 }}>
                    <Box>
                      <Typography variant="h5" fontWeight="bold" sx={{ color: "#1F2937" }}>50K+</Typography>
                      <Typography variant="body2" sx={{ color: "#6B7280" }}>Bugs Fixed</Typography>
                    </Box>
                    <Box>
                      <Typography variant="h5" fontWeight="bold" sx={{ color: "#1F2937" }}>1.2K+</Typography>
                      <Typography variant="body2" sx={{ color: "#6B7280" }}>Happy Teams</Typography>
                    </Box>
                  </Box>
                </Box>
              </motion.div>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Stats Section */}
      <Box sx={{ py: 10, background: "#14B8A6" }}>
        <Container maxWidth="lg">
          <Typography variant="h3" textAlign="center" sx={{ color: "white", fontWeight: "bold", mb: 8 }}>
            Trusted by teams worldwide
          </Typography>
          <Grid container spacing={4}>
            {stats.map((stat, index) => (
              <Grid item xs={6} md={3} key={index}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Box sx={{ textAlign: "center", color: "white" }}>
                    <Box sx={{ color: "#14B8A6", mb: 2, fontSize: "3rem" }}>{stat.icon}</Box>
                    <Typography variant="h3" fontWeight="bold" sx={{ mb: 1 }}>
                      {stat.number}
                    </Typography>
                    <Typography variant="body1" sx={{ opacity: 0.8 }}>
                      {stat.label}
                    </Typography>
                  </Box>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Testimonials Section */}
      <Box sx={{ py: 12, background: "#000000" }}>
        <Container maxWidth="lg">
          <Typography variant="h3" textAlign="center" sx={{ color: "white", fontWeight: "bold", mb: 2 }}>
            What our customers say
          </Typography>
          <Typography variant="body1" textAlign="center" sx={{ color: "rgba(255,255,255,0.8)", mb: 8, fontSize: "1.1rem" }}>
            Don't just take our word for it - hear from the teams using BugAnalyzer every day
          </Typography>
          <Grid container spacing={4}>
            {testimonials.map((testimonial, index) => (
              <Grid item xs={12} md={4} key={index}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                >
                  <Card sx={{
                    height: "100%",
                    p: 4,
                    borderRadius: "20px",
                    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
                    border: "1px solid #e5e7eb",
                    position: "relative",
                    "&:hover": {
                      transform: "translateY(-5px)",
                      boxShadow: "0 20px 40px rgba(20, 184, 166, 0.15)"
                    },
                    transition: "all 0.3s ease"
                  }}>
                    <FormatQuoteIcon sx={{ color: "#14B8A6", fontSize: "2rem", mb: 2 }} />
                    <Typography variant="body1" sx={{ mb: 3, color: "#374151", lineHeight: 1.7 }}>
                      "{testimonial.content}"
                    </Typography>
                    <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <StarIcon key={i} sx={{ color: "#fbbf24", fontSize: "1.2rem" }} />
                      ))}
                    </Box>
                    <Typography variant="subtitle1" fontWeight="bold" sx={{ color: "#1F2937" }}>
                      {testimonial.name}
                    </Typography>
                    <Typography variant="body2" sx={{ color: "#6B7280" }}>
                      {testimonial.role}
                    </Typography>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Team Section */}
      <Box sx={{ py: 12, background: "#000000" }}>
        <Container maxWidth="lg">
          <Typography variant="h3" textAlign="center" sx={{ color: "white", fontWeight: "bold", mb: 2 }}>
            Meet the team
          </Typography>
          <Typography variant="body1" textAlign="center" sx={{ color: "rgba(255,255,255,0.8)", mb: 8, fontSize: "1.1rem" }}>
            The passionate people behind BugAnalyzer
          </Typography>
          <Grid container spacing={6} justifyContent="center">
            {team.map((member, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Box sx={{ textAlign: "center" }}>
                    <Avatar sx={{ 
                      width: 120, 
                      height: 120, 
                      mx: "auto", 
                      mb: 3,
                      background: "linear-gradient(135deg, #14B8A6 0%, #06B6D4 100%)",
                      fontSize: "2rem",
                      fontWeight: "bold"
                    }}>
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </Avatar>
                    <Typography variant="h6" fontWeight="bold" sx={{ mb: 1, color: "white" }}>
                      {member.name}
                    </Typography>
                    <Typography variant="subtitle1" sx={{ mb: 2, color: "#14B8A6", fontWeight: "600" }}>
                      {member.role}
                    </Typography>
                    <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.8)", lineHeight: 1.6 }}>
                      {member.bio}
                    </Typography>
                  </Box>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Mission & Values Section */}
      <Box sx={{ py: 12, background: "#000000" }}>
        <Container maxWidth="lg">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Typography
              variant="h3"
              textAlign="center"
              sx={{ color: "white", fontWeight: "bold", mb: 4 }}
            >
              Our Mission & Values
            </Typography>
            <Typography
              variant="h6"
              textAlign="center"
              sx={{
                color: "rgba(255,255,255,0.8)",
                maxWidth: 800,
                mx: "auto",
                lineHeight: 1.8,
                mb: 10,
                fontSize: "1.2rem"
              }}
            >
              To revolutionize software development by making bug tracking intuitive, collaborative, and actually enjoyable for development teams worldwide.
            </Typography>
          </motion.div>

          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 4, maxWidth: 1000, mx: "auto" }}>
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <Card sx={{
                  height: "100%",
                  background: "rgba(255,255,255,0.05)",
                  backdropFilter: "blur(10px)",
                  borderRadius: "20px",
                  p: 4,
                  border: "1px solid rgba(255,255,255,0.1)",
                  "&:hover": {
                    background: "rgba(255,255,255,0.1)",
                    transform: "translateY(-5px)",
                    borderColor: "#14B8A6"
                  },
                  transition: "all 0.3s ease"
                }}>
                  <CardContent sx={{ textAlign: "center" }}>
                    <Box sx={{ color: "#14B8A6", mb: 3 }}>{value.icon}</Box>
                    <Typography variant="h6" fontWeight="bold" sx={{ mb: 2, color: "white" }}>
                      {value.title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.7)", lineHeight: 1.6 }}>
                      {value.desc}
                    </Typography>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </Box>
        </Container>
      </Box>

      {/* CTA Section */}
      <Box sx={{ py: 12, background: "#14B8A6" }}>
        <Container maxWidth="lg">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Typography
              variant="h3"
              textAlign="center"
              sx={{ color: "white", fontWeight: "bold", mb: 4 }}
            >
              Ready to join our mission?
            </Typography>
            <Typography
              variant="h6"
              textAlign="center"
              sx={{
                color: "rgba(255,255,255,0.9)",
                mb: 6,
                maxWidth: 600,
                mx: "auto",
                lineHeight: 1.6
              }}
            >
              Experience the difference that thoughtful design and genuine care for developers can make.
            </Typography>
            <Box sx={{ textAlign: "center" }}>
              <Button
                component={Link}
                to="/signup"
                variant="contained"
                size="large"
                sx={{
                  background: "rgba(255,255,255,0.9)",
                  color: "#14B8A6",
                  px: 6,
                  py: 2,
                  fontSize: "1.2rem",
                  fontWeight: "bold",
                  borderRadius: "50px",
                  mr: 2,
                  "&:hover": {
                    background: "white",
                    transform: "translateY(-2px)"
                  },
                  transition: "all 0.3s ease"
                }}
              >
                Start Free Trial
              </Button>
              <Button
                component={Link}
                to="/contact"
                variant="outlined"
                size="large"
                sx={{
                  borderColor: "rgba(255,255,255,0.5)",
                  color: "white",
                  px: 6,
                  py: 2,
                  fontSize: "1.2rem",
                  fontWeight: "bold",
                  borderRadius: "50px",
                  "&:hover": {
                    borderColor: "white",
                    background: "rgba(255,255,255,0.1)",
                    transform: "translateY(-2px)"
                  },
                  transition: "all 0.3s ease"
                }}
              >
                Contact Us
              </Button>
            </Box>
          </motion.div>
        </Container>
      </Box>

      {/* Footer */}
      <Box sx={{ py: 6, background: "#000000", borderTop: "1px solid #14B8A6" }}>
        <Container maxWidth="lg">
          <Typography
            variant="body2"
            textAlign="center"
            sx={{ color: "#9CA3AF" }}
          >
            © 2024 BugAnalyzer. Built with ❤️ for developers everywhere. | Privacy Policy | Terms of Service
          </Typography>
        </Container>
      </Box>
    </Box>
  );
}