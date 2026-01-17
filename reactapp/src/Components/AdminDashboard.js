import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Tabs,
  Tab,
  Grid,
  Card,
  CardContent,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  IconButton,
  TablePagination,
  FormControl,
  InputLabel,
  Select
} from "@mui/material";
import { motion } from "framer-motion";
import axios from "axios";
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import AssignmentIcon from '@mui/icons-material/Assignment';
import SearchIcon from '@mui/icons-material/Search';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import FileAttachmentModal from './FileAttachmentModal';

const roles = ["ADMIN", "TESTER", "DEVELOPER"];

function AdminDashboard() {
  const [tab, setTab] = useState(0);
  const [bugs, setBugs] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(6);
  const [sortBy, setSortBy] = useState('bugId');
  const [sortOrder, setSortOrder] = useState('asc');
  const [assignDialog, setAssignDialog] = useState(false);
  const [selectedBug, setSelectedBug] = useState(null);
  const [assignedDeveloper, setAssignedDeveloper] = useState('');
  const [editBugDialog, setEditBugDialog] = useState(false);
  const [bugForm, setBugForm] = useState({
    title: '',
    description: '',
    priority: 'Low',
    status: 'Open'
  });
  const [userPage, setUserPage] = useState(0);
  const [userRowsPerPage, setUserRowsPerPage] = useState(5);
  const [userSortBy, setUserSortBy] = useState('userid');
  const [userSortOrder, setUserSortOrder] = useState('asc');
  const [searchTerm, setSearchTerm] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [userForm, setUserForm] = useState({
    username: "",
    email: "",
    password: "",
    role: "TESTER"
  });
  const [bugAttachments, setBugAttachments] = useState({});
  const [attachmentModalOpen, setAttachmentModalOpen] = useState(false);
  const [selectedBugAttachments, setSelectedBugAttachments] = useState([]);
  const [selectedBugIdForAttachment, setSelectedBugIdForAttachment] = useState(null);

  useEffect(() => {
    fetchBugs();
    fetchUsers();
  }, []);

  const fetchBugs = async () => {
    try {
      setLoading(true);
      setError(null);
      console.log("Fetching all bugs from API...");
      
      // Try to get all unique reporters first, then fetch their bugs
      const usersResponse = await axios.get("http://localhost:8080/api/User");
      const allUsers = usersResponse.data || [];
      
      let allBugs = [];
      for (const user of allUsers) {
        try {
          const response = await axios.get(`http://localhost:8080/api/Bug/reporter/${user.username}`);
          allBugs = [...allBugs, ...(response.data || [])];
        } catch (err) {
          console.log(`No bugs found for user: ${user.username}`);
        }
      }
      
      console.log("Total bugs found:", allBugs.length);
      setBugs(allBugs);
      
      // Fetch attachments for each bug
      const attachmentsMap = {};
      for (const bug of allBugs) {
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
      setError(`Failed to fetch bugs: ${error.message}`);
      setBugs([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchUsers = async () => {
    try {
      const response = await axios.get("http://localhost:8080/api/User");
      setUsers(response.data);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  const handleUserFormChange = (e) => {
    setUserForm({ ...userForm, [e.target.name]: e.target.value });
  };

  const handleCreateUser = () => {
    setEditingUser(null);
    setUserForm({ username: "", email: "", password: "", role: "TESTER" });
    setOpenDialog(true);
  };

  const handleEditUser = (user) => {
    setEditingUser(user);
    setUserForm({
      username: user.username,
      email: user.email,
      password: "",
      role: user.role
    });
    setOpenDialog(true);
  };

  const handleSaveUser = async () => {
    try {
      if (editingUser) {
        await axios.put(`http://localhost:8080/api/User/${editingUser.userid}`, userForm);
        alert("✅ User updated successfully!");
      } else {
        await axios.post("http://localhost:8080/api/User", userForm);
        alert("✅ User created successfully!");
      }
      setOpenDialog(false);
      fetchUsers();
    } catch (error) {
      console.error("Error saving user:", error);
      alert("❌ Failed to save user");
    }
  };

  const handleDeleteUser = async (userId) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        await axios.delete(`http://localhost:8080/api/User/${userId}`);
        alert("✅ User deleted successfully!");
        fetchUsers();
      } catch (error) {
        console.error("Error deleting user:", error);
        alert("❌ Failed to delete user");
      }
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

  const handleAssignBug = (bug) => {
    setSelectedBug(bug);
    setAssignedDeveloper(bug.assignedTo || '');
    setAssignDialog(true);
  };

  const handleSaveAssignment = async () => {
    try {
      await axios.put(`http://localhost:8080/api/Bug/${selectedBug.bugId}`, {
        assignedTo: assignedDeveloper ? parseInt(assignedDeveloper) : null
      });
      alert('✅ Bug assigned successfully!');
      setAssignDialog(false);
      fetchBugs();
    } catch (error) {
      console.error('Error assigning bug:', error);
      alert('❌ Failed to assign bug');
    }
  };

  const getDeveloperName = (userId) => {
    const user = users.find(u => u.userid === userId && u.role === 'DEVELOPER');
    return user ? user.username : 'Unassigned';
  };

  const developers = users.filter(user => user.role === 'DEVELOPER');

  const handleEditBug = (bug) => {
    setSelectedBug(bug);
    setBugForm({
      title: bug.title,
      description: bug.description,
      priority: bug.priority,
      status: bug.status
    });
    setEditBugDialog(true);
  };

  const handleSaveBug = async () => {
    try {
      await axios.put(`http://localhost:8080/api/Bug/${selectedBug.bugId}`, bugForm);
      alert('✅ Bug updated successfully!');
      setEditBugDialog(false);
      fetchBugs();
    } catch (error) {
      console.error('Error updating bug:', error);
      alert('❌ Failed to update bug');
    }
  };

  const handleBugFormChange = (e) => {
    setBugForm({ ...bugForm, [e.target.name]: e.target.value });
  };

  const handleViewAttachments = (bugId) => {
    setSelectedBugIdForAttachment(bugId);
    setSelectedBugAttachments(bugAttachments[bugId] || []);
    setAttachmentModalOpen(true);
  };

  const filteredUsers = users.filter(user => 
    user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const sortedUsers = [...filteredUsers].sort((a, b) => {
    let aVal = a[userSortBy];
    let bVal = b[userSortBy];
    
    if (userSortBy === 'userid') {
      aVal = parseInt(aVal);
      bVal = parseInt(bVal);
    }
    
    if (userSortOrder === 'asc') {
      return aVal > bVal ? 1 : -1;
    } else {
      return aVal < bVal ? 1 : -1;
    }
  });

  const paginatedUsers = sortedUsers.slice(userPage * userRowsPerPage, userPage * userRowsPerPage + userRowsPerPage);

  const handleUserPageChange = (event, newPage) => {
    setUserPage(newPage);
  };

  const handleUserRowsPerPageChange = (event) => {
    setUserRowsPerPage(parseInt(event.target.value, 10));
    setUserPage(0);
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
         Admin Dashboard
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
        <Tab label=" All Bugs" />
        <Tab label="👥 User Management" />
      </Tabs>

      {/* All Bugs Tab */}
      {tab === 0 && (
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
              📊 All System Bugs ({bugs.length})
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
              Loading bugs...
            </Typography>
          )}
          {error && (
            <Typography variant="body1" color="error" sx={{ mb: 2 }}>
              {error}
            </Typography>
          )}
          {!loading && bugs.length === 0 && !error && (
            <Typography variant="body1" color="#666">
              No bugs found. The database might be empty or the backend server might not be running.
            </Typography>
          )}
          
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
                            backgroundColor: bug.priority === "Critical" ? "#dc2626" :
                                           bug.priority === "High" ? "#ea580c" :
                                           bug.priority === "Medium" ? "#d97706" : "#16a34a",
                            color: 'white',
                            fontWeight: 'bold',
                            fontSize: '0.75rem'
                          }}
                        />
                        <Chip
                          label={bug.status}
                          size="small"
                          sx={{
                            backgroundColor: bug.status === "Open" ? "#14B8A6" :
                                           bug.status === "In Progress" ? "#f59e0b" : "#10b981",
                            color: 'white',
                            fontWeight: 'bold',
                            fontSize: '0.75rem'
                          }}
                        />
                      </Box>
                      <Box sx={{ height: '100px', overflow: 'hidden', mb: 2 }}>
                        <Typography variant="caption" display="block" sx={{ color: "#6B7280", mb: 0.5, fontSize: '0.75rem' }}>
                          👤 Reporter: <strong>{bug.reporter}</strong>
                        </Typography>
                        <Typography variant="caption" display="block" sx={{ color: "#6B7280", mb: 0.5, fontSize: '0.75rem' }}>
                          👨💻 Assigned: <strong>{getDeveloperName(bug.assignedTo)}</strong>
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
                      <Box sx={{ display: 'flex', gap: 1, mt: 'auto', flexWrap: 'wrap', minHeight: '40px', alignItems: 'flex-start' }}>
                        <Button
                          variant="outlined"
                          size="small"
                          startIcon={<EditIcon />}
                          onClick={() => handleEditBug(bug)}
                          sx={{ 
                            borderColor: '#14B8A6',
                            color: '#14B8A6',
                            borderRadius: '8px',
                            fontWeight: '600',
                            '&:hover': { 
                              bgcolor: '#14B8A6', 
                              color: 'white',
                              transform: 'scale(1.05)'
                            },
                            transition: 'all 0.2s ease'
                          }}
                        >
                          Edit
                        </Button>
                        {bug.status === "Open" && (
                          <Button
                            variant="contained"
                            size="small"
                            startIcon={<AssignmentIcon />}
                            onClick={() => handleAssignBug(bug)}
                            sx={{ 
                              bgcolor: '#10b981',
                              borderRadius: '8px',
                              fontWeight: '600',
                              '&:hover': { 
                                bgcolor: '#059669',
                                transform: 'scale(1.05)'
                              },
                              transition: 'all 0.2s ease'
                            }}
                          >
                            Assign
                          </Button>
                        )}
                        {bugAttachments[bug.bugId] && bugAttachments[bug.bugId].length > 0 && (
                          <Button
                            variant="outlined"
                            size="small"
                            startIcon={<AttachFileIcon />}
                            onClick={() => handleViewAttachments(bug.bugId)}
                            sx={{ 
                              borderColor: '#14B8A6',
                              color: '#14B8A6',
                              borderRadius: '8px',
                              fontWeight: '600',
                              '&:hover': { 
                                backgroundColor: 'rgba(20, 184, 166, 0.1)',
                                borderColor: '#0891B2'
                              },
                              transition: 'all 0.2s ease'
                            }}
                          >
                            Files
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
                rowsPerPageOptions={[4, 8, 12, 16, 20, 24]}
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
        </Box>
      )}

      {/* User Management Tab */}
      {tab === 1 && (
        <Box sx={{ 
          bgcolor: 'white', 
          borderRadius: '20px', 
          p: 4,
          boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
        }}>
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
            <Typography variant="h4" sx={{ 
              color: "#333", 
              fontWeight: '700'
            }}>
              👥 User Management ({filteredUsers.length})
            </Typography>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={handleCreateUser}
              sx={{ 
                bgcolor: "#4caf50",
                '&:hover': { bgcolor: '#2e7d32' },
                borderRadius: '12px',
                px: 3
              }}
            >
              Add User
            </Button>
          </Box>

          {/* Search and Sort Controls */}
          <Box sx={{ display: 'flex', gap: 2, mb: 3, flexWrap: 'wrap' }}>
            <TextField
              placeholder="Search users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: <SearchIcon sx={{ color: '#666', mr: 1 }} />,
                sx: { 
                  color: '#333',
                  '& .MuiOutlinedInput-notchedOutline': {
                    borderColor: '#ddd'
                  },
                  '&:hover .MuiOutlinedInput-notchedOutline': {
                    borderColor: '#647FBC'
                  }
                }
              }}
              sx={{ 
                minWidth: 250,
                '& .MuiInputLabel-root': { color: '#666' }
              }}
            />
            <FormControl size="small" sx={{ minWidth: 120 }}>
              <InputLabel sx={{ color: '#666' }}>Sort By</InputLabel>
              <Select 
                value={userSortBy} 
                onChange={(e) => setUserSortBy(e.target.value)} 
                label="Sort By"
                sx={{ 
                  color: '#333',
                  '& .MuiOutlinedInput-notchedOutline': {
                    borderColor: '#ddd'
                  }
                }}
              >
                <MenuItem value="userid">ID</MenuItem>
                <MenuItem value="username">Name</MenuItem>
                <MenuItem value="role">Role</MenuItem>
              </Select>
            </FormControl>
            <Button
              variant="outlined"
              size="small"
              onClick={() => setUserSortOrder(userSortOrder === 'asc' ? 'desc' : 'asc')}
              startIcon={userSortOrder === 'asc' ? <ArrowUpwardIcon /> : <ArrowDownwardIcon />}
              sx={{ 
                color: '#647FBC',
                borderColor: '#647FBC',
                '&:hover': { borderColor: '#647FBC', bgcolor: 'rgba(100, 127, 188, 0.1)' }
              }}
            >
              {userSortOrder === 'asc' ? 'Ascending' : 'Descending'}
            </Button>
          </Box>

          <TableContainer component={Paper} sx={{ borderRadius: '16px', overflow: 'hidden' }}>
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: "#647FBC" }}>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>ID</TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Username</TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Email</TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Role</TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {paginatedUsers.map((user, index) => (
                  <TableRow 
                    key={user.userid}
                    sx={{ 
                      '&:nth-of-type(odd)': { bgcolor: '#f9f9f9' },
                      '&:hover': { bgcolor: '#e3f2fd' },
                      transition: 'background-color 0.2s'
                    }}
                  >
                    <TableCell sx={{ fontWeight: '600' }}>#{user.userid}</TableCell>
                    <TableCell sx={{ fontWeight: '500' }}>{user.username}</TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>
                      <Chip
                        label={user.role}
                        color={
                          user.role === "ADMIN" ? "error" :
                          user.role === "DEVELOPER" ? "warning" : "info"
                        }
                        size="small"
                        sx={{ fontWeight: '600' }}
                      />
                    </TableCell>
                    <TableCell>
                      <IconButton
                        onClick={() => handleEditUser(user)}
                        sx={{ 
                          color: '#647FBC',
                          '&:hover': { bgcolor: 'rgba(100, 127, 188, 0.1)' }
                        }}
                        size="small"
                      >
                        <EditIcon />
                      </IconButton>
                      <IconButton
                        onClick={() => handleDeleteUser(user.userid)}
                        sx={{ 
                          color: '#f44336',
                          '&:hover': { bgcolor: 'rgba(244, 67, 54, 0.1)' }
                        }}
                        size="small"
                      >
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          {filteredUsers.length > 0 && (
            <TablePagination
              component="div"
              count={filteredUsers.length}
              page={userPage}
              onPageChange={handleUserPageChange}
              rowsPerPage={userRowsPerPage}
              onRowsPerPageChange={handleUserRowsPerPageChange}
              rowsPerPageOptions={[5, 10, 15, 20]}
              labelRowsPerPage="Users per page:"
              labelDisplayedRows={({ from, to, count }) => `${from}-${to} of ${count}`}
              sx={{ 
                mt: 3, 
                display: 'flex', 
                justifyContent: 'center',
                color: '#333',
                '& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows': {
                  color: '#333'
                },
                '& .MuiIconButton-root': {
                  color: '#333'
                }
              }}
            />
          )}
        </Box>
      )}

      {/* User Form Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          {editingUser ? "Edit User" : "Create New User"}
        </DialogTitle>
        <DialogContent>
          <TextField
            name="username"
            label="Username"
            fullWidth
            margin="normal"
            value={userForm.username}
            onChange={handleUserFormChange}
            required
          />
          <TextField
            name="email"
            label="Email"
            type="email"
            fullWidth
            margin="normal"
            value={userForm.email}
            onChange={handleUserFormChange}
            required
          />
          <TextField
            name="password"
            label={editingUser ? "New Password (leave blank to keep current)" : "Password"}
            type="password"
            fullWidth
            margin="normal"
            value={userForm.password}
            onChange={handleUserFormChange}
            required={!editingUser}
          />
          <TextField
            name="role"
            label="Role"
            select
            fullWidth
            margin="normal"
            value={userForm.role}
            onChange={handleUserFormChange}
          >
            {roles.map((role) => (
              <MenuItem key={role} value={role}>
                {role}
              </MenuItem>
            ))}
          </TextField>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button onClick={handleSaveUser} variant="contained">
            {editingUser ? "Update" : "Create"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Assignment Dialog */}
      <Dialog open={assignDialog} onClose={() => setAssignDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Assign Bug to Developer</DialogTitle>
        <DialogContent>
          <Typography variant="body2" sx={{ mb: 2 }}>
            Bug: #{selectedBug?.bugId} - {selectedBug?.title}
          </Typography>
          <TextField
            select
            label="Assign to Developer"
            fullWidth
            margin="normal"
            value={assignedDeveloper}
            onChange={(e) => setAssignedDeveloper(e.target.value)}
          >
            <MenuItem value="">Unassigned</MenuItem>
            {developers.map((dev) => (
              <MenuItem key={dev.userid} value={dev.userid}>
                {dev.username} ({dev.email})
              </MenuItem>
            ))}
          </TextField>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setAssignDialog(false)}>Cancel</Button>
          <Button onClick={handleSaveAssignment} variant="contained">
            Assign
          </Button>
        </DialogActions>
      </Dialog>

      {/* Bug Edit Dialog */}
      <Dialog open={editBugDialog} onClose={() => setEditBugDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle sx={{ bgcolor: '#647FBC', color: 'white' }}>
          📝 Edit Bug #{selectedBug?.bugId}
        </DialogTitle>
        <DialogContent sx={{ mt: 2 }}>
          <TextField
            name="title"
            label="Bug Title"
            fullWidth
            margin="normal"
            value={bugForm.title}
            onChange={handleBugFormChange}
            required
          />
          <TextField
            name="description"
            label="Description"
            fullWidth
            margin="normal"
            multiline
            rows={4}
            value={bugForm.description}
            onChange={handleBugFormChange}
            required
          />
          <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
            <TextField
              name="priority"
              label="Priority"
              select
              fullWidth
              value={bugForm.priority}
              onChange={handleBugFormChange}
            >
              <MenuItem value="Low">Low</MenuItem>
              <MenuItem value="Medium">Medium</MenuItem>
              <MenuItem value="High">High</MenuItem>
              <MenuItem value="Critical">Critical</MenuItem>
            </TextField>
            <TextField
              name="status"
              label="Status"
              select
              fullWidth
              value={bugForm.status}
              onChange={handleBugFormChange}
            >
              <MenuItem value="Open">Open</MenuItem>
              <MenuItem value="In Progress">In Progress</MenuItem>
              <MenuItem value="Resolved">Resolved</MenuItem>
              <MenuItem value="Closed">Closed</MenuItem>
            </TextField>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditBugDialog(false)}>Cancel</Button>
          <Button onClick={handleSaveBug} variant="contained" sx={{ bgcolor: '#647FBC' }}>
            Save Changes
          </Button>
        </DialogActions>
      </Dialog>

      <FileAttachmentModal
        open={attachmentModalOpen}
        onClose={() => setAttachmentModalOpen(false)}
        attachments={selectedBugAttachments}
        bugId={selectedBugIdForAttachment}
      />
    </Box>
  );
}

export default AdminDashboard;