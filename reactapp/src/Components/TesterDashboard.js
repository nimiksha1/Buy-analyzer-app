import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  MenuItem,
  Tabs,
  Tab,
  Grid,
  Card,
  CardContent,
  Chip,
  Paper,
  TablePagination,
  FormControl,
  InputLabel,
  Select,
  IconButton,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction
} from "@mui/material";
import { motion } from "framer-motion";
import axios from "axios";
import BugReportIcon from '@mui/icons-material/BugReport';
import ListAltIcon from '@mui/icons-material/ListAlt';
import AddIcon from '@mui/icons-material/Add';
import CloseIcon from '@mui/icons-material/Close';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import DeleteIcon from '@mui/icons-material/Delete';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import FileAttachmentModal from './FileAttachmentModal';

const priorities = ["Low", "Medium", "High", "Critical"];

function TesterDashboard() {
  const [tab, setTab] = useState(0);
  const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser') || '{}');
  const [newBug, setNewBug] = useState({
    title: "",
    description: "",
    priority: "Low",
    reporter: loggedInUser.username || "Tester",
  });
  const [bugs, setBugs] = useState([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(6);
  const [sortBy, setSortBy] = useState('bugId');
  const [sortOrder, setSortOrder] = useState('desc');
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [bugAttachments, setBugAttachments] = useState({});
  const [attachmentModalOpen, setAttachmentModalOpen] = useState(false);
  const [selectedBugAttachments, setSelectedBugAttachments] = useState([]);
  const [selectedBugId, setSelectedBugId] = useState(null);

  useEffect(() => {
    fetchBugs();
  }, []);

  const fetchBugs = async () => {
    try {
      const reporter = loggedInUser.username || "Tester";
      const response = await axios.get(`http://localhost:8080/api/Bug/reporter/${reporter}`);
      setBugs(response.data);
      
      // Fetch attachments for each bug
      const attachmentsMap = {};
      for (const bug of response.data) {
        try {
          const attachResponse = await axios.get(`http://localhost:8080/api/attachments/bug/${bug.bugId}`);
          attachmentsMap[bug.bugId] = attachResponse.data;
        } catch (error) {
          attachmentsMap[bug.bugId] = [];
        }
      }
      setBugAttachments(attachmentsMap);
    } catch (error) {
      console.error("Error fetching bugs:", error);
    }
  };

  const handleChange = (e) => {
    setNewBug({ ...newBug, [e.target.name]: e.target.value });
  };

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files);
    setSelectedFiles(prev => [...prev, ...files]);
  };

  const removeFile = (index) => {
    setSelectedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleViewAttachments = (bugId) => {
    setSelectedBugId(bugId);
    setSelectedBugAttachments(bugAttachments[bugId] || []);
    setAttachmentModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const bugResponse = await axios.post("http://localhost:8080/api/Bug", {
        title: newBug.title,
        description: newBug.description,
        priority: newBug.priority,
        reporter: newBug.reporter
      });
      
      console.log('Bug created:', bugResponse.data);
      const bugId = bugResponse.data.bugId;
      console.log('Bug ID:', bugId);
      
      // Upload files if any
      if (selectedFiles.length > 0) {
        console.log('Uploading', selectedFiles.length, 'files for bug', bugId);
        
        // Test server connectivity first
        try {
          const serverTest = await axios.get('http://localhost:8080/api/attachments/test');
          console.log('Server test:', serverTest.data);
        } catch (serverError) {
          console.error('Server not reachable:', serverError);
          alert('Server is not running or not accessible on port 8080');
          return;
        }
        
        for (const file of selectedFiles) {
          const formData = new FormData();
          formData.append('file', file);
          formData.append('uploadedBy', newBug.reporter);
          
          try {
            console.log('Uploading file:', file.name, 'to bug:', bugId);
            const uploadResponse = await axios.post(`http://localhost:8080/api/attachments/upload/${bugId}`, formData, {
              headers: {
                'Content-Type': 'multipart/form-data'
              }
            });
            console.log('File uploaded successfully:', uploadResponse.data);
          } catch (fileError) {
            console.error("Error uploading file:", fileError);
            console.error("File error details:", fileError.response?.data);
            alert(`Failed to upload file: ${file.name} - ${fileError.response?.data || fileError.message}`);
          }
        }
        // Wait a moment for uploads to complete
        await new Promise(resolve => setTimeout(resolve, 1000));
      }
      
      setNewBug({ title: "", description: "", priority: "Low", reporter: loggedInUser.username || "Tester" });
      setSelectedFiles([]);
      fetchBugs();
      setTab(1);
      alert("✅ Bug reported successfully!");
    } catch (error) {
      console.error("Error submitting bug:", error);
      alert("❌ Failed to submit bug");
    }
  };

  const handleCloseBug = async (bugId) => {
    try {
      await axios.put(`http://localhost:8080/api/Bug/${bugId}`, {
        status: "Closed"
      });
      fetchBugs();
      alert("✅ Bug closed successfully!");
    } catch (error) {
      console.error("Error closing bug:", error);
      alert("❌ Failed to close bug");
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "Critical": return "#dc2626";
      case "High": return "#ea580c";
      case "Medium": return "#d97706";
      case "Low": return "#16a34a";
      default: return "#6b7280";
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Open": return "#14B8A6";
      case "In Progress": return "#f59e0b";
      case "Closed": return "#10b981";
      default: return "#6b7280";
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
    <Box sx={{ 
      minHeight: "100vh", 
      background: "linear-gradient(135deg, #14B8A6 0%, #0891B2 50%, #06B6D4 100%)", 
      p: 3 
    }}>
      <Typography variant="h3" gutterBottom fontWeight="800" sx={{ 
        color: "white", 
        textAlign: "center", 
        mb: 4,
        textShadow: "2px 2px 6px rgba(0,0,0,0.3)"
      }}>
        🧪 Tester Dashboard
      </Typography>

      <Tabs
        value={tab}
        onChange={(e, newValue) => setTab(newValue)}
        sx={{ 
          mb: 4,
          '& .MuiTab-root': {
            color: 'rgba(255,255,255,0.7)',
            fontWeight: '600',
            fontSize: '16px',
            textTransform: 'none'
          },
          '& .Mui-selected': {
            color: 'white !important'
          },
          '& .MuiTabs-indicator': {
            backgroundColor: 'white',
            height: '3px'
          }
        }}
        centered
      >
        <Tab icon={<AddIcon />} label="Report Bug" iconPosition="start" />
        <Tab icon={<ListAltIcon />} label="My Bugs" iconPosition="start" />
      </Tabs>

      {/* Report Bug Form */}
      {tab === 0 && (
        <Box sx={{ 
          bgcolor: 'white', 
          borderRadius: '20px', 
          p: 4,
          boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
        }}>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Paper
              sx={{
                maxWidth: 700,
                mx: "auto",
                p: 6,
                background: "white",
                borderRadius: "24px",
                boxShadow: "0 8px 32px rgba(0,0,0,0.1)"
              }}
            >
              <Box sx={{ textAlign: "center", mb: 4 }}>
                <BugReportIcon sx={{ fontSize: 48, color: "#14B8A6", mb: 2 }} />
                <Typography
                  variant="h5"
                  fontWeight="bold"
                  sx={{ color: "#333", mb: 1 }}
                >
                  Report a New Bug
                </Typography>
                <Typography variant="body2" sx={{ color: "#666" }}>
                  Help us improve by reporting issues you encounter
                </Typography>
              </Box>
              
              <form onSubmit={handleSubmit}>
                <TextField
                  name="title"
                  label="Bug Title"
                  fullWidth
                  margin="normal"
                  required
                  value={newBug.title}
                  onChange={handleChange}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "12px",
                      "& fieldset": {
                        borderColor: "#ddd"
                      },
                      "&:hover fieldset": {
                        borderColor: "#14B8A6"
                      },
                      "&.Mui-focused fieldset": {
                        borderColor: "#14B8A6"
                      }
                    },
                    "& .MuiInputLabel-root": {
                      color: "#666"
                    },
                    "& .MuiOutlinedInput-input": {
                      color: "#333"
                    }
                  }}
                />
                <TextField
                  name="description"
                  label="Description"
                  fullWidth
                  margin="normal"
                  multiline
                  rows={4}
                  required
                  value={newBug.description}
                  onChange={handleChange}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "12px",
                      "& fieldset": {
                        borderColor: "#ddd"
                      },
                      "&:hover fieldset": {
                        borderColor: "#14B8A6"
                      },
                      "&.Mui-focused fieldset": {
                        borderColor: "#14B8A6"
                      }
                    },
                    "& .MuiInputLabel-root": {
                      color: "#666"
                    },
                    "& .MuiOutlinedInput-input": {
                      color: "#333"
                    }
                  }}
                />
                <TextField
                  name="priority"
                  label="Priority"
                  select
                  fullWidth
                  margin="normal"
                  value={newBug.priority}
                  onChange={handleChange}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "12px",
                      "& fieldset": {
                        borderColor: "#ddd"
                      },
                      "&:hover fieldset": {
                        borderColor: "#14B8A6"
                      },
                      "&.Mui-focused fieldset": {
                        borderColor: "#14B8A6"
                      }
                    },
                    "& .MuiInputLabel-root": {
                      color: "#666"
                    },
                    "& .MuiSelect-select": {
                      color: "#333"
                    }
                  }}
                >
                  {priorities.map((p) => (
                    <MenuItem key={p} value={p}>
                      {p}
                    </MenuItem>
                  ))}
                </TextField>
                
                {/* File Attachment Section */}
                <Box sx={{ mt: 3 }}>
                  <Typography variant="h6" sx={{ mb: 2, color: "#333", fontWeight: "600" }}>
                    📎 Attach Files (Optional)
                  </Typography>
                  
                  <Button
                    variant="outlined"
                    component="label"
                    startIcon={<CloudUploadIcon />}
                    sx={{
                      borderColor: "#14B8A6",
                      color: "#14B8A6",
                      borderRadius: "12px",
                      fontWeight: "600",
                      mb: 2,
                      "&:hover": {
                        backgroundColor: "rgba(20, 184, 166, 0.1)",
                        borderColor: "#0891B2"
                      }
                    }}
                  >
                    Choose Files
                    <input
                      type="file"
                      multiple
                      hidden
                      onChange={handleFileSelect}
                      accept=".jpg,.jpeg,.png,.gif,.pdf,.doc,.docx,.txt,.log"
                    />
                  </Button>
                  
                  {selectedFiles.length > 0 && (
                    <Paper sx={{ p: 2, backgroundColor: "#f8f9fa", borderRadius: "12px" }}>
                      <Typography variant="subtitle2" sx={{ mb: 1, color: "#666" }}>
                        Selected Files ({selectedFiles.length}):
                      </Typography>
                      <List dense>
                        {selectedFiles.map((file, index) => (
                          <ListItem key={index} sx={{ py: 0.5 }}>
                            <AttachFileIcon sx={{ mr: 1, color: "#14B8A6", fontSize: "18px" }} />
                            <ListItemText 
                              primary={file.name}
                              secondary={`${(file.size / 1024).toFixed(1)} KB`}
                              primaryTypographyProps={{ fontSize: "14px" }}
                              secondaryTypographyProps={{ fontSize: "12px" }}
                            />
                            <ListItemSecondaryAction>
                              <IconButton 
                                edge="end" 
                                size="small" 
                                onClick={() => removeFile(index)}
                                sx={{ color: "#dc2626" }}
                              >
                                <DeleteIcon fontSize="small" />
                              </IconButton>
                            </ListItemSecondaryAction>
                          </ListItem>
                        ))}
                      </List>
                    </Paper>
                  )}
                </Box>
                
                <Button
                  type="submit"
                  variant="contained"
                  fullWidth
                  sx={{
                    mt: 4,
                    py: 2,
                    fontSize: "16px",
                    fontWeight: "bold",
                    borderRadius: "12px",
                    background: "linear-gradient(135deg, #14B8A6 0%, #0891B2 100%)",
                    boxShadow: "0 8px 25px rgba(20, 184, 166, 0.3)",
                    "&:hover": {
                      background: "linear-gradient(135deg, #0891B2 0%, #14B8A6 100%)",
                      transform: "translateY(-2px)",
                      boxShadow: "0 12px 35px rgba(20, 184, 166, 0.4)"
                    },
                    transition: "all 0.3s ease"
                  }}
                >
                  Submit Bug Report
                </Button>
              </form>
            </Paper>
          </motion.div>
        </Box>
      )}

      {/* Bug List */}
      {tab === 1 && (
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
              📊 My Reported Bugs ({bugs.length})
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
          
          {bugs.length === 0 ? (
            <Paper
              sx={{
                p: 6,
                textAlign: "center",
                background: "#f9f9f9",
                borderRadius: "16px",
                border: "1px solid #ddd"
              }}
            >
              <BugReportIcon sx={{ fontSize: 64, color: "#ccc", mb: 2 }} />
              <Typography variant="h6" sx={{ color: "#666", mb: 1 }}>
                No bugs reported yet
              </Typography>
              <Typography variant="body2" sx={{ color: "#999" }}>
                Start by reporting your first bug using the form above
              </Typography>
            </Paper>
          ) : (
            <>
              <Grid container spacing={3} sx={{ justifyContent: 'flex-start' }}>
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
                        borderRadius: '20px',
                        boxShadow: '0 12px 40px rgba(20, 184, 166, 0.15), 0 4px 12px rgba(0,0,0,0.1)',
                        border: '2px solid rgba(20, 184, 166, 0.1)',
                        background: 'linear-gradient(145deg, #ffffff 0%, #f8fafc 100%)',
                        transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                        position: 'relative',
                        overflow: 'hidden',
                        '&::before': {
                          content: '""',
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          right: 0,
                          height: '4px',
                          background: bug.priority === 'Critical' ? '#dc2626' : 
                                     bug.priority === 'High' ? '#ea580c' :
                                     bug.priority === 'Medium' ? '#d97706' : '#16a34a'
                        },
                        '&:hover': {
                          transform: 'translateY(-12px) scale(1.02)',
                          boxShadow: '0 20px 60px rgba(20, 184, 166, 0.25), 0 8px 20px rgba(0,0,0,0.15)',
                          borderColor: '#14B8A6'
                        }
                      }}>
                        <CardContent sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column' }}>
                          <Typography variant="h6" sx={{ 
                            color: "#14B8A6", 
                            fontWeight: 'bold',
                            mb: 1,
                            fontSize: '1rem',
                            height: '48px',
                            display: '-webkit-box',
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden'
                          }}>
                            #{bug.bugId} - {bug.title}
                          </Typography>
                          <Typography variant="body2" sx={{ 
                            color: "#6B7280", 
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
                          <Box sx={{ mb: 2, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                            <Chip
                              label={bug.priority}
                              size="small"
                              sx={{
                                backgroundColor: getPriorityColor(bug.priority),
                                color: 'white',
                                fontWeight: 'bold',
                                fontSize: '0.75rem'
                              }}
                            />
                            <Chip
                              label={bug.status}
                              size="small"
                              sx={{
                                backgroundColor: getStatusColor(bug.status),
                                color: 'white',
                                fontWeight: 'bold',
                                fontSize: '0.75rem'
                              }}
                            />
                          </Box>
                          <Box sx={{ mb: 2, height: '80px', overflow: 'hidden' }}>
                            <Typography variant="caption" display="block" sx={{ color: "#6B7280", mb: 0.5, fontSize: '0.75rem' }}>
                              👤 Reporter: <strong>{bug.reporter}</strong>
                            </Typography>
                            <Typography variant="caption" display="block" sx={{ color: "#6B7280", mb: 0.5, fontSize: '0.75rem' }}>
                              📅 Created: <strong>{bug.createdDate ? new Date(bug.createdDate).toLocaleDateString() : "N/A"}</strong>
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
                          {bug.status !== "Closed" && (
                            <Button
                              variant="outlined"
                              size="small"
                              startIcon={<CloseIcon />}
                              onClick={() => handleCloseBug(bug.bugId)}
                              sx={{
                                borderColor: "#dc2626",
                                color: "#dc2626",
                                borderRadius: "8px",
                                fontWeight: "600",
                                mt: 'auto',
                                "&:hover": {
                                  backgroundColor: "#dc2626",
                                  color: "white",
                                  transform: "scale(1.05)"
                                },
                                transition: "all 0.2s ease"
                              }}
                            >
                              Close Bug
                            </Button>
                          )}
                        </CardContent>
                      </Card>
                    </motion.div>
                  </Grid>
                ))}
              </Grid>
              
              {bugs.length > 0 && (
                <Box sx={{ 
                  mt: 4, 
                  display: 'flex', 
                  justifyContent: 'center',
                  background: 'rgba(20, 184, 166, 0.05)',
                  borderRadius: '16px',
                  p: 2
                }}>
                  <TablePagination
                    component="div"
                    count={bugs.length}
                    page={page}
                    onPageChange={handleChangePage}
                    rowsPerPage={rowsPerPage}
                    onRowsPerPageChange={handleChangeRowsPerPage}
                    rowsPerPageOptions={[6, 12, 18, 24]}
                    labelRowsPerPage="Bugs per page:"
                    labelDisplayedRows={({ from, to, count }) => `${from}-${to} of ${count} bugs`}
                    sx={{ 
                      color: '#14B8A6',
                      fontWeight: '600',
                      '& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows': {
                        color: '#14B8A6',
                        fontWeight: '600'
                      },
                      '& .MuiIconButton-root': {
                        color: '#14B8A6',
                        '&:hover': {
                          backgroundColor: 'rgba(20, 184, 166, 0.1)'
                        }
                      },
                      '& .MuiSelect-select': {
                        color: '#14B8A6'
                      }
                    }}
                  />
                </Box>
              )}
            </>
          )}
        </Box>
      )}
      
      <FileAttachmentModal
        open={attachmentModalOpen}
        onClose={() => setAttachmentModalOpen(false)}
        attachments={selectedBugAttachments}
        bugId={selectedBugId}
      />
    </Box>
  );
}

export default TesterDashboard;