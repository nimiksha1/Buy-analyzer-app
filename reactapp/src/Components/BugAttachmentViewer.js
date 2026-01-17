import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Button,
  Chip,
  Paper
} from '@mui/material';
import axios from 'axios';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import DownloadIcon from '@mui/icons-material/Download';
import FileAttachmentModal from './FileAttachmentModal';

const BugAttachmentViewer = () => {
  const [bugs, setBugs] = useState([]);
  const [bugAttachments, setBugAttachments] = useState({});
  const [attachmentModalOpen, setAttachmentModalOpen] = useState(false);
  const [selectedBugAttachments, setSelectedBugAttachments] = useState([]);
  const [selectedBugId, setSelectedBugId] = useState(null);

  useEffect(() => {
    fetchBugsWithAttachments();
  }, []);

  const fetchBugsWithAttachments = async () => {
    try {
      const response = await axios.get('http://localhost:8080/api/Bug');
      setBugs(response.data);
      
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
      console.error('Error fetching bugs:', error);
    }
  };

  const handleViewAttachments = (bugId) => {
    setSelectedBugId(bugId);
    setSelectedBugAttachments(bugAttachments[bugId] || []);
    setAttachmentModalOpen(true);
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'Critical': return '#dc2626';
      case 'High': return '#ea580c';
      case 'Medium': return '#d97706';
      case 'Low': return '#16a34a';
      default: return '#6b7280';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Open': return '#14B8A6';
      case 'In Progress': return '#f59e0b';
      case 'Closed': return '#10b981';
      default: return '#6b7280';
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', background: 'linear-gradient(135deg, #14B8A6 0%, #0891B2 50%, #06B6D4 100%)', p: 3 }}>
      <Typography variant="h3" gutterBottom fontWeight="800" sx={{ color: 'white', textAlign: 'center', mb: 4 }}>
        📎 Bug Attachments Viewer
      </Typography>

      <Paper sx={{ p: 3, borderRadius: '20px' }}>
        <Grid container spacing={3}>
          {bugs.map((bug) => (
            <Grid item xs={12} sm={6} md={4} key={bug.bugId}>
              <Card sx={{ height: '100%', borderRadius: '16px', boxShadow: '0 8px 32px rgba(0,0,0,0.1)' }}>
                <CardContent>
                  <Typography variant="h6" sx={{ color: '#14B8A6', fontWeight: 'bold', mb: 1 }}>
                    #{bug.bugId} - {bug.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#6B7280', mb: 2 }}>
                    {bug.description}
                  </Typography>
                  
                  <Box sx={{ mb: 2, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                    <Chip
                      label={bug.priority}
                      size="small"
                      sx={{ backgroundColor: getPriorityColor(bug.priority), color: 'white', fontWeight: 'bold' }}
                    />
                    <Chip
                      label={bug.status}
                      size="small"
                      sx={{ backgroundColor: getStatusColor(bug.status), color: 'white', fontWeight: 'bold' }}
                    />
                  </Box>

                  <Typography variant="caption" display="block" sx={{ color: '#6B7280', mb: 1 }}>
                    Reporter: {bug.reporter}
                  </Typography>

                  {bugAttachments[bug.bugId] && bugAttachments[bug.bugId].length > 0 ? (
                    <Button
                      variant="outlined"
                      size="small"
                      startIcon={<AttachFileIcon />}
                      onClick={() => handleViewAttachments(bug.bugId)}
                      sx={{ borderColor: '#14B8A6', color: '#14B8A6', mt: 1 }}
                    >
                      View {bugAttachments[bug.bugId].length} Attachment(s)
                    </Button>
                  ) : (
                    <Typography variant="caption" sx={{ color: '#999', fontStyle: 'italic' }}>
                      No attachments
                    </Typography>
                  )}
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Paper>

      <FileAttachmentModal
        open={attachmentModalOpen}
        onClose={() => setAttachmentModalOpen(false)}
        attachments={selectedBugAttachments}
        bugId={selectedBugId}
      />
    </Box>
  );
};

export default BugAttachmentViewer;