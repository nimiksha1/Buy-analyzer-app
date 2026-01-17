import React, { useState, useEffect } from 'react';
import {
  IconButton,
  Badge,
  Menu,
  MenuItem,
  Typography,
  Box,
  Divider,
  Button
} from '@mui/material';
import NotificationsIcon from '@mui/icons-material/Notifications';
import axios from 'axios';

const NotificationBell = () => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser') || '{}');

  useEffect(() => {
    if (loggedInUser.userid) {
      fetchNotifications();
      // Poll for new notifications every 30 seconds
      const interval = setInterval(fetchNotifications, 30000);
      return () => clearInterval(interval);
    }
  }, [loggedInUser.userid]);

  const fetchNotifications = async () => {
    try {
      const response = await axios.get(`http://localhost:8080/api/notifications/user/${loggedInUser.userid}`);
      setNotifications(response.data);
      
      const unreadResponse = await axios.get(`http://localhost:8080/api/notifications/user/${loggedInUser.userid}/unread`);
      setUnreadCount(unreadResponse.data.length);
    } catch (error) {
      console.error('Error fetching notifications:', error);
    }
  };

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const markAsRead = async (notificationId) => {
    try {
      await axios.put(`http://localhost:8080/api/notifications/${notificationId}/read`);
      fetchNotifications();
    } catch (error) {
      console.error('Error marking notification as read:', error);
    }
  };

  const markAllAsRead = async () => {
    try {
      await axios.put(`http://localhost:8080/api/notifications/user/${loggedInUser.userid}/read-all`);
      fetchNotifications();
    } catch (error) {
      console.error('Error marking all notifications as read:', error);
    }
  };

  const formatTime = (dateTime) => {
    const date = new Date(dateTime);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${diffDays}d ago`;
  };

  return (
    <>
      <IconButton
        size="large"
        onClick={handleClick}
        sx={{ 
          color: 'white',
          '&:hover': { transform: 'scale(1.1)' },
          transition: 'transform 0.2s ease'
        }}
      >
        <Badge badgeContent={unreadCount} color="error">
          <NotificationsIcon />
        </Badge>
      </IconButton>

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleClose}
        PaperProps={{
          sx: {
            width: 350,
            maxHeight: 400,
            bgcolor: '#1a1a2e',
            color: 'white',
            border: '1px solid #333',
            borderRadius: 2
          }
        }}
      >
        <Box sx={{ p: 2, borderBottom: '1px solid #333' }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h6" sx={{ color: '#4A90E2' }}>
              Notifications
            </Typography>
            {unreadCount > 0 && (
              <Button
                size="small"
                onClick={markAllAsRead}
                sx={{ color: '#4A90E2', fontSize: '0.75rem' }}
              >
                Mark all read
              </Button>
            )}
          </Box>
        </Box>

        {notifications.length === 0 ? (
          <MenuItem disabled>
            <Typography variant="body2" sx={{ color: '#999' }}>
              No notifications
            </Typography>
          </MenuItem>
        ) : (
          notifications.slice(0, 10).map((notification, index) => (
            <Box key={notification.notificationId}>
              <MenuItem
                onClick={() => !notification.isRead && markAsRead(notification.notificationId)}
                sx={{
                  whiteSpace: 'normal',
                  py: 1.5,
                  backgroundColor: notification.isRead ? 'transparent' : 'rgba(74, 144, 226, 0.1)',
                  '&:hover': { bgcolor: 'rgba(74, 144, 226, 0.2)' }
                }}
              >
                <Box sx={{ width: '100%' }}>
                  <Typography variant="body2" sx={{ mb: 0.5 }}>
                    {notification.message}
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#999' }}>
                    {formatTime(notification.createdAt)}
                  </Typography>
                </Box>
              </MenuItem>
              {index < notifications.length - 1 && <Divider sx={{ borderColor: '#333' }} />}
            </Box>
          ))
        )}
      </Menu>
    </>
  );
};

export default NotificationBell;