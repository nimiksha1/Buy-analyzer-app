import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  IconButton,
  Typography,
  Box,
  Chip,
  Divider
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import DownloadIcon from '@mui/icons-material/Download';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile';
import ImageIcon from '@mui/icons-material/Image';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';

const FileAttachmentModal = ({ open, onClose, attachments, bugId }) => {
  const handleDownload = (attachmentId, fileName) => {
    const link = document.createElement('a');
    link.href = `http://localhost:8080/api/attachments/download/${attachmentId}`;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getFileIcon = (fileName) => {
    const extension = fileName.split('.').pop().toLowerCase();
    if (['jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp'].includes(extension)) {
      return <ImageIcon sx={{ color: '#4caf50' }} />;
    } else if (extension === 'pdf') {
      return <PictureAsPdfIcon sx={{ color: '#f44336' }} />;
    } else {
      return <InsertDriveFileIcon sx={{ color: '#2196f3' }} />;
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle sx={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        background: 'linear-gradient(135deg, #14B8A6 0%, #0891B2 100%)',
        color: 'white',
        mb: 0
      }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <AttachFileIcon />
          <Typography variant="h6">Bug #{bugId} Attachments</Typography>
          {attachments && attachments.length > 0 && (
            <Chip 
              label={`${attachments.length} file${attachments.length > 1 ? 's' : ''}`} 
              size="small" 
              sx={{ 
                bgcolor: 'rgba(255,255,255,0.2)', 
                color: 'white',
                fontWeight: 'bold'
              }} 
            />
          )}
        </Box>
        <IconButton onClick={onClose} sx={{ color: 'white' }}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent sx={{ p: 0 }}>
        {attachments && attachments.length > 0 ? (
          <List sx={{ p: 0 }}>
            {attachments.map((attachment, index) => (
              <React.Fragment key={attachment.attachmentId}>
                <ListItem 
                  sx={{ 
                    py: 2, 
                    px: 3,
                    '&:hover': { 
                      bgcolor: 'rgba(20, 184, 166, 0.05)',
                      transition: 'background-color 0.2s ease'
                    }
                  }}
                >
                  <Box sx={{ mr: 2 }}>
                    {getFileIcon(attachment.fileName)}
                  </Box>
                  <ListItemText
                    primary={
                      <Typography variant="subtitle1" sx={{ fontWeight: '600', color: '#333' }}>
                        {attachment.fileName}
                      </Typography>
                    }
                    secondary={
                      <Box sx={{ mt: 1 }}>
                        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mb: 1 }}>
                          <Chip 
                            label={formatFileSize(attachment.fileSize)} 
                            size="small" 
                            variant="outlined"
                            sx={{ fontSize: '0.75rem' }}
                          />
                          <Chip 
                            label={attachment.fileType || 'Unknown'} 
                            size="small" 
                            variant="outlined"
                            sx={{ fontSize: '0.75rem' }}
                          />
                        </Box>
                        <Typography variant="caption" display="block" sx={{ color: '#666', mb: 0.5 }}>
                          📅 Uploaded: {new Date(attachment.uploadedAt).toLocaleString()}
                        </Typography>
                        <Typography variant="caption" display="block" sx={{ color: '#666' }}>
                          👤 By: {attachment.uploadedBy}
                        </Typography>
                      </Box>
                    }
                  />
                  <ListItemSecondaryAction>
                    <IconButton
                      edge="end"
                      onClick={() => handleDownload(attachment.attachmentId, attachment.fileName)}
                      sx={{ 
                        color: '#14B8A6',
                        bgcolor: 'rgba(20, 184, 166, 0.1)',
                        '&:hover': { 
                          bgcolor: '#14B8A6',
                          color: 'white',
                          transform: 'scale(1.1)'
                        },
                        transition: 'all 0.2s ease'
                      }}
                    >
                      <DownloadIcon />
                    </IconButton>
                  </ListItemSecondaryAction>
                </ListItem>
                {index < attachments.length - 1 && <Divider />}
              </React.Fragment>
            ))}
          </List>
        ) : (
          <Box sx={{ textAlign: 'center', py: 6 }}>
            <AttachFileIcon sx={{ fontSize: 64, color: '#ccc', mb: 2 }} />
            <Typography variant="h6" sx={{ color: '#666', mb: 1 }}>
              No attachments found
            </Typography>
            <Typography variant="body2" color="textSecondary">
              This bug doesn't have any attached files.
            </Typography>
          </Box>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default FileAttachmentModal;