import React, { useState, useEffect } from "react";
import { Grid, Card, CardContent, Typography, CircularProgress } from "@mui/material";
import BugStatusChart from "../charts/BugStatusChart";
import SeverityChart from "../charts/SeverityChart";
import axios from "axios";

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await axios.get("http://localhost:8080/api/Bug/stats");
      setStats(response.data);
    } catch (error) {
      console.error("Error fetching stats:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div style={{ background: 'linear-gradient(135deg, #14B8A6 0%, #0891B2 50%, #06B6D4 100%)', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <CircularProgress sx={{ color: 'white' }} size={60} />
      </div>
    );
  }

  const statusCounts = stats?.statusCounts || {};
  const priorityCounts = stats?.priorityCounts || {};
  const totalBugs = stats?.totalBugs || 0;

  return (
    <div style={{ background: 'linear-gradient(135deg, #14B8A6 0%, #0891B2 50%, #06B6D4 100%)', minHeight: '100vh', padding: '20px' }}>
      <Typography variant="h4" sx={{ color: 'white', fontWeight: 'bold', mb: 4, textAlign: 'center' }}>
        📊 Bug Analytics Dashboard
      </Typography>
      
      <Grid container spacing={3}>
        {/* Quick Stats */}
        <Grid item xs={12} md={3}>
          <Card sx={{ 
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', 
            color: 'white',
            borderRadius: 3,
            boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
            transition: 'transform 0.3s',
            '&:hover': { transform: 'translateY(-5px)' }
          }}>
            <CardContent sx={{ textAlign: 'center' }}>
              <Typography variant="h6" sx={{ fontWeight: 'bold' }}>📋 Total Bugs</Typography>
              <Typography variant="h3" sx={{ fontWeight: 'bold', mt: 1 }}>{totalBugs}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={3}>
          <Card sx={{ 
            background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%)', 
            color: 'white',
            borderRadius: 3,
            boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
            transition: 'transform 0.3s',
            '&:hover': { transform: 'translateY(-5px)' }
          }}>
            <CardContent sx={{ textAlign: 'center' }}>
              <Typography variant="h6" sx={{ fontWeight: 'bold' }}>🔴 Open</Typography>
              <Typography variant="h3" sx={{ fontWeight: 'bold', mt: 1 }}>{statusCounts.Open || 0}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={3}>
          <Card sx={{ 
            background: 'linear-gradient(135deg, #ffa726 0%, #fb8c00 100%)', 
            color: 'white',
            borderRadius: 3,
            boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
            transition: 'transform 0.3s',
            '&:hover': { transform: 'translateY(-5px)' }
          }}>
            <CardContent sx={{ textAlign: 'center' }}>
              <Typography variant="h6" sx={{ fontWeight: 'bold' }}>🟡 In Progress</Typography>
              <Typography variant="h3" sx={{ fontWeight: 'bold', mt: 1 }}>{statusCounts["In Progress"] || 0}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={3}>
          <Card sx={{ 
            background: 'linear-gradient(135deg, #4caf50 0%, #2e7d32 100%)', 
            color: 'white',
            borderRadius: 3,
            boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
            transition: 'transform 0.3s',
            '&:hover': { transform: 'translateY(-5px)' }
          }}>
            <CardContent sx={{ textAlign: 'center' }}>
              <Typography variant="h6" sx={{ fontWeight: 'bold' }}>✅ Closed</Typography>
              <Typography variant="h3" sx={{ fontWeight: 'bold', mt: 1 }}>{statusCounts.Closed || 0}</Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Charts */}
        <Grid item xs={12} md={6}>
          <Card sx={{ 
            borderRadius: 3, 
            boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
            background: 'rgba(255,255,255,0.95)'
          }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#333', mb: 2 }}>📊 Bug Status Overview</Typography>
              <BugStatusChart data={statusCounts} />
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card sx={{ 
            borderRadius: 3, 
            boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
            background: 'rgba(255,255,255,0.95)'
          }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#333', mb: 2 }}>⚡ Priority Distribution</Typography>
              <SeverityChart data={priorityCounts} />
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </div>
  );
}