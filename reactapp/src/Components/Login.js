import React, { useState } from "react";
import {
  TextField,
  Button,
  Paper,
  Typography,
  Box,
  Link as MuiLink,
  InputAdornment,
  IconButton,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import axios from "axios";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!form.email || !form.password) {
      alert("Please fill in all fields");
      return;
    }

    try {
      // Get user by email first
      const userResponse = await axios.get(`http://localhost:8080/api/User/email/${form.email}`);
      const user = userResponse.data;
      
      // Now login with username and password
      const loginResponse = await axios.post('http://localhost:8080/api/User/login', {
        username: user.username,
        password: form.password
      });
      
      const loggedInUser = loginResponse.data;
      localStorage.setItem('loggedInUser', JSON.stringify({
        userid: loggedInUser.userid,
        username: loggedInUser.username,
        email: loggedInUser.email,
        role: loggedInUser.role
      }));
      alert("Login successful ✅");
      const role = loggedInUser.role.toLowerCase();
      window.location.href = `/${role}`;
    } catch (error) {
      console.error('Login error:', error);
      alert("Invalid email or password");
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
          maxWidth: 700,
          minHeight: 450,
          width: "100%",
          borderRadius: "20px",
          overflow: "hidden",
          bgcolor: "white",
          boxShadow: "0 20px 40px rgba(0,0,0,0.4), 0 8px 16px rgba(0,0,0,0.2)",
          border: "2px solid rgba(20, 184, 166, 0.2)",
          backdropFilter: "blur(10px)",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Left Side - Cartoon Image */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          style={{ flex: 1 }}
        >
          <Box
            sx={{
              height: "100%",
              background: "linear-gradient(135deg, #F0F9FF 0%, #E0F2FE 50%, #CFFAFE 100%)",
              display: { xs: "none", md: "flex" },
              alignItems: "center",
              justifyContent: "center",
              p: 5,
              position: "relative",
              "&::before": {
                content: '""',
                position: "absolute",
                top: "20%",
                left: "10%",
                width: "80px",
                height: "80px",
                background: "rgba(20, 184, 166, 0.1)",
                borderRadius: "50%",
                filter: "blur(20px)",
              },
              "&::after": {
                content: '""',
                position: "absolute",
                bottom: "20%",
                right: "10%",
                width: "60px",
                height: "60px",
                background: "rgba(6, 182, 212, 0.1)",
                borderRadius: "50%",
                filter: "blur(15px)",
              }
            }}
          >
            <motion.img
              src="https://cdni.iconscout.com/illustration/premium/thumb/user-login-4268415-3551762.png"
              alt="Login Illustration"
              style={{
                width: "100%",
                maxWidth: "280px",
                height: "auto",
                borderRadius: "15px",
                filter: "drop-shadow(0 10px 25px rgba(0,0,0,0.2))",
                zIndex: 2,
                position: "relative",
              }}
              whileHover={{ scale: 1.05, rotate: 2 }}
              transition={{ type: "spring", stiffness: 300 }}
            />
          </Box>
        </motion.div>

        {/* Right Side - Login Form */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{ flex: 1 }}
        >
          <Box sx={{ 
            p: 4, 
            display: "flex", 
            flexDirection: "column", 
            justifyContent: "center", 
            height: "100%",
            position: "relative",
            "&::before": {
              content: '""',
              position: "absolute",
              top: "10%",
              right: "10%",
              width: "100px",
              height: "100px",
              background: "radial-gradient(circle, rgba(20, 184, 166, 0.05) 0%, transparent 70%)",
              borderRadius: "50%",
            }
          }}>
        <Typography variant="h4" gutterBottom fontWeight="bold" sx={{ color: "#1F2937", mb: 1 }}>
          Welcome Back!
        </Typography>
        <Typography variant="body1" sx={{ color: "#6B7280", mb: 4 }}>
          Sign in to continue to BugAnalyzer
        </Typography>

        <form onSubmit={handleSubmit} autoComplete="off">
          <TextField
            name="email"
            label="Email Address"
            type="email"
            fullWidth
            margin="normal"
            required
            value={form.email}
            onChange={handleChange}
            autoComplete="username"
            key="email-field"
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
            type={showPassword ? "text" : "password"}
            fullWidth
            margin="normal"
            required
            value={form.password}
            onChange={handleChange}
            autoComplete="new-password"
            key="password-field"
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() => setShowPassword(!showPassword)}
                    edge="end"
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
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

          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button
              type="submit"
              variant="contained"
              fullWidth
              sx={{
                mt: 4,
                mb: 3,
                borderRadius: "15px",
                bgcolor: "#14B8A6",
                "&:hover": { 
                  bgcolor: "#0891B2",
                  boxShadow: "0 12px 30px rgba(20, 184, 166, 0.4)",
                  transform: "translateY(-2px)"
                },
                fontWeight: "bold",
                textTransform: "none",
                py: 2,
                fontSize: "1.1rem",
                boxShadow: "0 6px 20px rgba(20, 184, 166, 0.3)",
                transition: "all 0.3s ease",
              }}
            >
              Sign In
            </Button>
          </motion.div>
          
          <Typography variant="body2" textAlign="center" sx={{ color: "#6B7280" }}>
            Don't have an account?{" "}
            <MuiLink
              component={Link}
              to="/signup"
              underline="hover"
              sx={{ fontWeight: "bold", color: "#14B8A6" }}
            >
              Sign up here
            </MuiLink>
          </Typography>
        </form>
        </Box>
        </motion.div>
      </Paper>
    </Box>
  );
}
