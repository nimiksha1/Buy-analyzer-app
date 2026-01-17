import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Chip,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  TablePagination,
  FormControl,
  InputLabel,
  Select
} from "@mui/material";
import { motion } from "framer-motion";
import axios from "axios";
import EditIcon from '@mui/icons-material/Edit';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import FileAttachmentModal from './FileAttachmentModal';

function DeveloperDashboard() {
  const [bugs, setBugs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(6);
  const [sortBy, setSortBy] = useState('bugId');
  const [sortOrder, setSortOrder] = useState('asc');
  const [editDialog, setEditDialog] = useState(false);
  const [selectedBug, setSelectedBug] = useState(null);
  const [statusForm, setStatusForm] = useState('');
  const [bugAttachments, setBugAttachments] = useState({});
  const [attachmentModalOpen, setAttachmentModalOpen] = useState(false);
  const [selectedBugAttachments, setSelectedBugAttachments] = useState([]);
  const [selectedBugId, setSelectedBugId] = useState(null);

  const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser') || '{}');

  useEffect(() => {
    fetchAssignedBugs();
  }, []);

  const fetchAssignedBugs = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Get all bugs and filter by assignedTo
      const usersResponse = await axios.get("http://localhost:8080/api/User");
      const allUsers = usersResponse.data || [];
      
      let assignedBugs = [];
      for (const user of allUsers) {
        try {
          const response = await axios.get(`http://localhost:8080/api/Bug/reporter/${user.username}`);
          const userBugs = response.data || [];
          // Filter bugs assigned to current developer
          const developerBugs = userBugs.filter(bug => bug.assignedTo === loggedInUser.userid);
          assignedBugs = [...assignedBugs, ...developerBugs];
        } catch (err) {
          console.log(`No bugs found for user: ${user.username}`);
        }
      }
      
      setBugs(assignedBugs);
      
      // Fetch attachments for each assigned bug
      const attachmentsMap = {};
      for (const bug of assignedBugs) {
        try {
          const attachResponse = await axios.get(`http://localhost:8080/api/attachments/bug/${bug.bugId}`);
          attachmentsMap[bug.bugId] = attachResponse.data;
        } catch (error) {
          attachmentsMap[bug.bugId] = [];
        }
      }
      setBugAttachments(attachmentsMap);
    } catch (error) {
      console.error("Error fetching assigned bugs:", error);
      setError("Failed to fetch assigned bugs");
    } finally {
      setLoading(false);
    }
  };

  const handleEditStatus = (bug) => {
    setSelectedBug(bug);
    setStatusForm(bug.status);
    setEditDialog(true);
  };

  const handleViewAttachments = (bugId) => {
    setSelectedBugId(bugId);
    setSelectedBugAttachments(bugAttachments[bugId] || []);
    setAttachmentModalOpen(true);
  };

  const handleSaveStatus = async () => {
    try {
      await axios.put(`http://localhost:8080/api/Bug/${selectedBug.bugId}`, {
        status: statusForm
      });
      alert('✅ Bug status updated successfully!');
      setEditDialog(false);
      fetchAssignedBugs();
    } catch (error) {
      console.error('Error updating bug status:', error);
      alert('❌ Failed to update bug status');
    }
  };

  const sortedBugs = [...bugs].sort((a, b) => {
    let aVal = a[sortBy];
    let bVal = b[sortBy];
    
    if (sortBy === 'bugId') {
      aVal = parseInt(aVal);
      bVal = parseInt(bVal);
    }
    
    if (sortOrder === 'asc') {
      return aVal > bVal ? 1 : -1;
    } else {
      return aVal < bVal ? 1 : -1;
    }
  });

  const paginatedBugs = sortedBugs.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  return (
    <Box sx={{ minHeight: "100vh", background: "linear-gradient(135deg, #14B8A6 0%, #0891B2 50%, #06B6D4 100%)", p: 3 }}>
      <Typography variant="h3" gutterBottom fontWeight="800" sx={{ 
        color: "white", 
        textAlign: "center", 
        mb: 4,
        textShadow: "2px 2px 6px rgba(0,0,0,0.3)"
      }}>
        🛠️ Developer Dashboard
      </Typography>

      <Box sx={{ 
        bgcolor: 'white', 
        borderRadius: '20px', 
        p: 4,
        boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
      }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h4" sx={{ 
            color: "#333", 
            fontWeight: '700'
          }}>
            📋 My Assigned Bugs ({bugs.length})
          </Typography>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <FormControl size="small" sx={{ minWidth: 120 }}>
              <InputLabel>Sort By</InputLabel>
              <Select value={sortBy} onChange={(e) => setSortBy(e.target.value)} label="Sort By">
                <MenuItem value="bugId">Bug ID</MenuItem>
                <MenuItem value="priority">Priority</MenuItem>
                <MenuItem value="status">Status</MenuItem>
                <MenuItem value="title">Title</MenuItem>
              </Select>
            </FormControl>
            <Button
              variant="outlined"
              size="small"
              onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
              startIcon={sortOrder === 'asc' ? <ArrowUpwardIcon /> : <ArrowDownwardIcon />}
            >
              {sortOrder === 'asc' ? 'Ascending' : 'Descending'}
            </Button>
          </Box>
        </Box>
        
        {loading && (
          <Typography variant="body1" color="#666">
            Loading assigned bugs...
          </Typography>
        )}
        {error && (
          <Typography variant="body1" color="error" sx={{ mb: 2 }}>
            {error}
          </Typography>
        )}
        {!loading && bugs.length === 0 && !error && (
          <Typography variant="body1" color="#666">
            No bugs assigned to you yet.
          </Typography>
        )}
        
        <Grid container spacing={2}>
          {paginatedBugs.map((bug, index) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={bug.bugId}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <Card sx={{ 
                  width: '100%',
                  height: '380px',
                  borderRadius: '16px',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
                  transition: 'all 0.3s ease',
                  overflow: 'hidden',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: '0 16px 48px rgba(0,0,0,0.2)'
                  }
                }}>
                  <CardContent sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column' }}>
                    <Typography variant="h6" sx={{ 
                      color: "#647FBC", 
                      fontWeight: 'bold', 
                      mb: 1,
                      height: '48px',
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                      fontSize: '1rem'
                    }}>
                      #{bug.bugId} - {bug.title}
                    </Typography>
                    <Typography variant="body2" sx={{ 
                      color: "#666", 
                      mb: 2,
                      height: '60px',
                      display: '-webkit-box',
                      WebkitLineClamp: 3,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                      fontSize: '0.875rem'
                    }}>
                      {bug.description}
                    </Typography>
                    <Box sx={{ mb: 1 }}>
                      <Chip
                        label={bug.priority}
                        color={
                          bug.priority === "Critical" ? "error" :
                          bug.priority === "High" ? "warning" : "success"
                        }
                        size="small"
                        sx={{ mr: 1 }}
                      />
                      <Chip
                        label={bug.status}
                        color={
                          bug.status === "Open" ? "info" :
                          bug.status === "In Progress" ? "warning" : "success"
                        }
                        size="small"
                      />
                    </Box>
                    <Box sx={{ height: '80px', overflow: 'hidden', mb: 2 }}>
                      <Typography variant="caption" display="block" sx={{ color: "#999", fontSize: '0.75rem', mb: 0.5 }}>
                        Reporter: {bug.reporter}
                      </Typography>
                      <Typography variant="caption" display="block" sx={{ color: "#999", fontSize: '0.75rem', mb: 0.5 }}>
                        Created: {bug.createdDate ? new Date(bug.createdDate).toLocaleDateString() : "N/A"}
                      </Typography>
                      {bugAttachments[bug.bugId] && bugAttachments[bug.bugId].length > 0 && (
                        <Typography 
                          variant="caption" 
                          display="block" 
                          sx={{ 
                            color: "#14B8A6", 
                            fontWeight: 'bold',
                            cursor: 'pointer',
                            fontSize: '0.75rem',
                            '&:hover': { textDecoration: 'underline' }
                          }}
                          onClick={() => handleViewAttachments(bug.bugId)}
                        >
                          📎 {bugAttachments[bug.bugId].length} attachment(s)
                        </Typography>
                      )}
                    </Box>
                    <Box sx={{ display: 'flex', gap: 1, mt: 'auto' }}>
                      <Button
                        variant="contained"
                        size="small"
                        startIcon={<EditIcon />}
                        onClick={() => handleEditStatus(bug)}
                        sx={{ 
                          bgcolor: '#647FBC',
                          '&:hover': { bgcolor: '#4a63a5' }
                        }}
                      >
                        Update Status
                      </Button>
                      {bugAttachments[bug.bugId] && bugAttachments[bug.bugId].length > 0 && (
                        <Button
                          variant="outlined"
                          size="small"
                          startIcon={<AttachFileIcon />}
                          onClick={() => handleViewAttachments(bug.bugId)}
                          sx={{ 
                            borderColor: '#14B8A6',
                            color: '#14B8A6',
                            '&:hover': { 
                              backgroundColor: 'rgba(20, 184, 166, 0.1)',
                              borderColor: '#0891B2'
                            }
                          }}
                        >
                          View Files
                        </Button>
                      )}
                    </Box>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
        
        {bugs.length > 0 && (
          <TablePagination
            component="div"
            count={bugs.length}
            page={page}
            onPageChange={handleChangePage}
            rowsPerPage={rowsPerPage}
            onRowsPerPageChange={handleChangeRowsPerPage}
            rowsPerPageOptions={[3, 6, 9, 12, 15, 18]}
            labelRowsPerPage="Bugs per page:"
            labelDisplayedRows={({ from, to, count }) => `${from}-${to} of ${count}`}
            sx={{ mt: 3, display: 'flex', justifyContent: 'center' }}
          />
        )}
      </Box>

      {/* Status Edit Dialog */}
      <Dialog open={editDialog} onClose={() => setEditDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ bgcolor: '#647FBC', color: 'white' }}>
          📝 Update Bug Status
        </DialogTitle>
        <DialogContent sx={{ mt: 2 }}>
          <Typography variant="body2" sx={{ mb: 2 }}>
            Bug: #{selectedBug?.bugId} - {selectedBug?.title}
          </Typography>
          <TextField
            select
            label="Status"
            fullWidth
            margin="normal"
            value={statusForm}
            onChange={(e) => setStatusForm(e.target.value)}
          >
            <MenuItem value="In Progress">In Progress</MenuItem>
            <MenuItem value="Resolved">Resolved</MenuItem>
          </TextField>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditDialog(false)}>Cancel</Button>
          <Button onClick={handleSaveStatus} variant="contained" sx={{ bgcolor: '#647FBC' }}>
            Update Status
          </Button>
        </DialogActions>
      </Dialog>

      <FileAttachmentModal
        open={attachmentModalOpen}
        onClose={() => setAttachmentModalOpen(false)}
        attachments={selectedBugAttachments}
        bugId={selectedBugId}
      />
    </Box>
  );
}

export default DeveloperDashboard;