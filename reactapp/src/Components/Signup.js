import React, { useState } from "react";
import {
  TextField,
  Button,
  Paper,
  Typography,
  MenuItem,
  Box,
  Link as MuiLink,
  FormControlLabel,
  Checkbox,
} from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import axios from "axios";

const roles = ["Tester", "Developer", "Admin", "Stakeholder"];

export default function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    role: "",
  });
  const [agree, setAgree] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleCheckbox = (e) => {
    setAgree(e.target.checked);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.username || !form.email || !form.password || !form.role) {
      alert("Please fill in all fields");
      return;
    }

    if (!agree) {
      alert("You must agree to the Terms & Conditions");
      return;
    }

    try {
      const response = await axios.post("http://localhost:8080/api/User", form);
      alert("Signup successful ✅");
      console.log("Saved user:", response.data);

      setForm({ username: "", email: "", password: "", role: "" });
      setAgree(false);
      navigate("/login");
    } catch (error) {
      console.error("Full error:", error);
      const errorMsg = error.response?.data || error.message || "Signup failed. Please try again.";
      alert(`Error: ${errorMsg}`);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #14B8A6, #0891B2, #06B6D4, #67E8F9)",
        p: 2,
        position: "relative",
        "&::before": {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: "radial-gradient(circle at 20% 80%, rgba(255,255,255,0.1) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255,255,255,0.1) 0%, transparent 50%)",
        }
      }}
    >
      <Paper
        elevation={12}
        sx={{
          display: "flex",
          maxWidth: 750,
          minHeight: 380,
          width: "100%",
          borderRadius: "24px",
          overflow: "hidden",
          bgcolor: "rgba(255,255,255,0.98)",
          boxShadow: "0 32px 64px rgba(0,0,0,0.12), 0 16px 32px rgba(20,184,166,0.08)",
          border: "1px solid rgba(255,255,255,0.8)",
          backdropFilter: "blur(20px)",
          position: "relative",
          zIndex: 1,
          transition: "all 0.3s ease",
          "&:hover": {
            transform: "translateY(-4px)",
            boxShadow: "0 40px 80px rgba(0,0,0,0.15), 0 20px 40px rgba(20,184,166,0.12)"
          }
        }}
      >
        {/* Left side - Image */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          style={{ flex: 1 }}
        >
          <Box
            sx={{
              height: "100%",
              background: "linear-gradient(135deg, #F8FAFC 0%, #F1F5F9 50%, #E2E8F0 100%)",
              display: { xs: "none", md: "flex" },
              alignItems: "center",
              justifyContent: "center",
              p: 3,
              position: "relative",
              overflow: "hidden",
              "&::before": {
                content: '""',
                position: "absolute",
                top: "15%",
                left: "5%",
                width: "60px",
                height: "60px",
                background: "linear-gradient(135deg, rgba(20,184,166,0.15), rgba(6,182,212,0.1))",
                borderRadius: "50%",
                filter: "blur(25px)",
              },
              "&::after": {
                content: '""',
                position: "absolute",
                bottom: "15%",
                right: "5%",
                width: "40px",
                height: "40px",
                background: "linear-gradient(135deg, rgba(6,182,212,0.15), rgba(20,184,166,0.1))",
                borderRadius: "50%",
                filter: "blur(20px)",
              }
            }}
          >
            <motion.img
              src="https://img.freepik.com/premium-vector/illustration-vector-graphic-cartoon-character-online-registration_516790-1805.jpg?w=2000"
              alt="Online Registration illustration"
              style={{
                width: "100%",
                maxWidth: "260px",
                height: "auto",
                borderRadius: "20px",
                filter: "drop-shadow(0 12px 30px rgba(0,0,0,0.15))",
                zIndex: 2,
                position: "relative",
              }}
              whileHover={{ scale: 1.05, rotate: 2 }}
              transition={{ type: "spring", stiffness: 300 }}
            />
          </Box>
        </motion.div>
        
        {/* Right side - Form */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{ flex: 1 }}
        >
          <Box sx={{ 
            p: 3, 
            display: "flex", 
            flexDirection: "column", 
            justifyContent: "center", 
            height: "100%",
            position: "relative",
            background: "linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(248,250,252,0.95) 100%)",
            "&::before": {
              content: '""',
              position: "absolute",
              top: "8%",
              right: "8%",
              width: "80px",
              height: "80px",
              background: "radial-gradient(circle, rgba(20,184,166,0.08) 0%, transparent 70%)",
              borderRadius: "50%",
              filter: "blur(15px)"
            }
          }}>
            <Typography variant="h4" gutterBottom fontWeight="700" sx={{ color: "#1F2937", mb: 0.5, fontSize: "1.8rem" }}>
              Join Us Today
            </Typography>
            <Typography variant="body1" sx={{ color: "#6B7280", mb: 2.5, fontSize: "0.9rem" }}>
              Create account or{" "}
              <MuiLink
                component={Link}
                to="/login"
                sx={{ 
                  fontWeight: "600",
                  color: "#14B8A6",
                  textDecoration: "none",
                  "&:hover": { textDecoration: "underline" }
                }}
              >
                Sign in
              </MuiLink>
            </Typography>

            <form onSubmit={handleSubmit}>
              <TextField
                name="username"
                label="Full Name"
                fullWidth
                margin="normal"
                required
                value={form.username}
                onChange={handleChange}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "12px",
                    "&:hover fieldset": {
                      borderColor: "#14B8A6",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#14B8A6",
                    }
                  }
                }}
              />
              <TextField
                name="email"
                label="Email Address"
                type="email"
                fullWidth
                margin="normal"
                required
                value={form.email}
                onChange={handleChange}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "12px",
                    "&:hover fieldset": {
                      borderColor: "#14B8A6",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#14B8A6",
                    }
                  }
                }}
              />
              <TextField
                name="password"
                label="Password"
                type="password"
                fullWidth
                margin="normal"
                required
                value={form.password}
                onChange={handleChange}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "12px",
                    "&:hover fieldset": {
                      borderColor: "#14B8A6",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#14B8A6",
                    }
                  }
                }}
              />
              <TextField
                name="role"
                label="Role"
                select
                fullWidth
                margin="normal"
                required
                value={form.role}
                onChange={handleChange}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "12px",
                    "&:hover fieldset": {
                      borderColor: "#14B8A6",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#14B8A6",
                    }
                  }
                }}
              >
                {roles.map((r) => (
                  <MenuItem key={r} value={r.toUpperCase()}>
                    {r}
                  </MenuItem>
                ))}
              </TextField>

              <FormControlLabel
                control={<Checkbox checked={agree} onChange={handleCheckbox} />}
                label={<Typography variant="body2">I agree to Terms & Conditions</Typography>}
                sx={{ mt: 2, mb: 1 }}
              />

              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button
                  type="submit"
                  variant="contained"
                  fullWidth
                  sx={{
                    mt: 2.5,
                    mb: 1.5,
                    borderRadius: "16px",
                    background: "linear-gradient(135deg, #14B8A6 0%, #0891B2 100%)",
                    "&:hover": { 
                      background: "linear-gradient(135deg, #0891B2 0%, #0284C7 100%)",
                      boxShadow: "0 16px 40px rgba(20, 184, 166, 0.35)",
                      transform: "translateY(-3px)"
                    },
                    fontWeight: "600",
                    textTransform: "none",
                    py: 1.8,
                    fontSize: "1rem",
                    boxShadow: "0 8px 25px rgba(20, 184, 166, 0.25)",
                    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                    border: "1px solid rgba(255,255,255,0.2)"
                  }}
                >
                  Create Account
                </Button>
              </motion.div>
            </form>
          </Box>
        </motion.div>
      </Paper>
    </Box>
  );
}