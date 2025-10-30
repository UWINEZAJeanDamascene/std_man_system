import React, { useState, useEffect } from 'react';
import {
  Container,
  Grid,
  Paper,
  Typography,
  Box,
  Card,
  CardContent,
  CircularProgress,
  Avatar,
  Chip,
  Divider,
  IconButton
} from '@mui/material';
import {
  TrendingUp,
  School,
  Assignment,
  Schedule,
  Visibility,
  Delete,
  EmojiEvents,
  Person
} from '@mui/icons-material';
import { attendanceAPI, coursesAPI, studentsAPI } from '../services/api';

const StudentDashboard = () => {
  const [myAttendance, setMyAttendance] = useState([]);
  const [myCourses, setMyCourses] = useState([]);
  const [overallAttendance, setOverallAttendance] = useState(0);
  const [loading, setLoading] = useState(true);
  
  const handleDeleteAttendance = async (recordId) => {
    if (!window.confirm('Are you sure you want to delete this attendance record?')) {
      return;
    }

    try {
      const response = await attendanceAPI.delete(recordId);
      if (response.status === 200) {
        // Update the attendance list after successful deletion
        setMyAttendance(prevAttendance => 
          prevAttendance.filter(record => record.id !== recordId)
        );
        // Show success message
        alert('Attendance record deleted successfully.');
      }
    } catch (error) {
      console.error('Error deleting attendance record:', error);
      
      const errorData = error.response?.data;
      const errorMessage = typeof errorData === 'object' ? 
        errorData.message || errorData.error : 
        typeof errorData === 'string' ? errorData : 'An unknown error occurred';

      if (error.response?.status === 404) {
        alert('Attendance record not found. The page will refresh.');
        window.location.reload();
      } else if (error.response?.status === 403) {
        alert('You do not have permission to delete this record.');
      } else {
        alert(`Error deleting attendance record: ${errorMessage}`);
      }
    }
  };
  const studentId = localStorage.getItem('userId');

  // Get user info for welcome message
  const getUserName = () => {
    return localStorage.getItem('name') || 'Student';
  };

  const getCurrentTime = () => {
    const now = new Date();
    const hour = now.getHours();
    
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        console.log('Fetching current student data...');
        
        // Get the current student using the new endpoint
        const currentStudentResponse = await studentsAPI.getCurrent();
        const currentStudent = currentStudentResponse.data;
        console.log('Current student:', currentStudent);
        
        if (!currentStudent) {
          console.error('Current student not found');
          return;
        }

        const actualStudentId = currentStudent.id;
        const currentEmail = currentStudent.email;

        // Fetch all courses and filter those where the current student is enrolled
        const coursesResponse = await coursesAPI.getAll();
        const allCourses = coursesResponse.data || [];
        const enrolled = allCourses.filter(c => {
          const students = c.students || [];
          return students.some(s => String(s.id) === String(actualStudentId) || String(s.email) === currentEmail);
        });
        setMyCourses(enrolled);
        console.log('Enrolled courses:', enrolled);

        // Fetch student's attendance records using the actual student ID
        const attendanceResponse = await attendanceAPI.getByStudent(actualStudentId);
        setMyAttendance(attendanceResponse.data || []);
        console.log('Attendance records:', attendanceResponse.data);

        // Calculate overall attendance
        if (attendanceResponse.data && attendanceResponse.data.length > 0) {
          const presentCount = attendanceResponse.data.filter(record => record.status === 'Present').length;
          const percentage = (presentCount / attendanceResponse.data.length) * 100;
          setOverallAttendance(percentage);
          console.log('Overall attendance percentage:', percentage);
        } else {
          console.log('No attendance records found');
        }
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
        // Log detailed error information
        if (error.response) {
          console.error('API Error Response:', error.response.data);
          console.error('API Error Status:', error.response.status);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [studentId]);

  const getAttendanceColor = (percentage) => {
    if (percentage >= 90) return '#4CAF50';
    if (percentage >= 75) return '#FF9800';
    return '#F44336';
  };


  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4, display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '50vh' }}>
        <CircularProgress size={60} />
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box 
        display="flex" 
        flexDirection={{ xs: 'column', sm: 'row' }}
        justifyContent="space-between" 
        alignItems={{ xs: 'flex-start', sm: 'center' }} 
        mb={4}
      >
        <Typography
          variant="h3"
          sx={{
            fontWeight: 700,
            background: 'linear-gradient(135deg, #2196F3 0%, #1976D2 100%)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontSize: { xs: '2rem', sm: '2.5rem', md: '2rem' }
          }}
        >
          My Dashboard
        </Typography>
        
        {/* Welcome Message Text */}
        <Box
          textAlign={{ xs: 'left', sm: 'center' }}
          sx={{
            display: 'block',
            mt: { xs: 2, sm: 0 }
          }}
        >
          <Typography 
            variant="h6" 
            fontWeight="600" 
            color="textSecondary"
            sx={{
              fontSize: { xs: '1rem', sm: '1.25rem' }
            }}
          >
            {getCurrentTime()}, {getUserName()}!
          </Typography>
        </Box>
      </Box>
      
      <Box
        display={{ xs: 'block', sm: 'block', md: 'grid' }}
        gridTemplateColumns={{ md: 'repeat(3, 1fr)' }}
        gap={4}
        mb={4}
      >
        {/* Summary Cards - Force stacking on small screens */}
        <Box sx={{ width: '100%', mb: { xs: 3, sm: 3, md: 0 } }}>
          <Card
            sx={{
              width: '100%',
              height: { xs: 'auto', sm: 'auto', md: '180px' },
              background: 'linear-gradient(135deg, #4CAF50 0%, #388E3C 100%)',
              color: 'white',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: '0px 12px 32px rgba(76, 175, 80, 0.4)',
              }
            }}
          >
            <CardContent sx={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', px: { xs: 3, sm: 3, md: 2 } }}>
              <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
                <Avatar sx={{ backgroundColor: 'rgba(255, 255, 255, 0.2)' }}>
                  <TrendingUp />
                </Avatar>
                <Typography variant="body2" sx={{ opacity: 0.8 }}>
                  Overall
                </Typography>
              </Box>
              <Typography variant="h3" fontWeight="bold" mb={1}>
                {overallAttendance.toFixed(1)}%
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.8 }}>
                Attendance Rate
              </Typography>
            </CardContent>
          </Card>
        </Box>
        
        <Box sx={{ width: '100%', mb: { xs: 3, sm: 3, md: 0 } }}>
          <Card
            sx={{
              width: '100%',
              height: { xs: 'auto', sm: 'auto', md: '180px' },
              background: 'linear-gradient(135deg, #2196F3 0%, #1976D2 100%)',
              color: 'white',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: '0px 12px 32px rgba(33, 150, 243, 0.4)',
              }
            }}
          >
            <CardContent sx={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', px: { xs: 3, sm: 3, md: 2 } }}>
              <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
                <Avatar sx={{ backgroundColor: 'rgba(255, 255, 255, 0.2)' }}>
                  <School />
                </Avatar>
                <Typography variant="body2" sx={{ opacity: 0.8 }}>
                  Active
                </Typography>
              </Box>
              <Typography variant="h3" fontWeight="bold" mb={1}>
                {myCourses.length}
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.8 }}>
                Enrolled Courses
              </Typography>
            </CardContent>
          </Card>
        </Box>
        
        <Box sx={{ width: '100%', mb: { xs: 3, sm: 3, md: 0 } }}>
          <Card
            sx={{
              width: '100%',
              height: { xs: 'auto', sm: 'auto', md: '180px' },
              background: 'linear-gradient(135deg, #FF9800 0%, #F57C00 100%)',
              color: 'white',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: '0px 12px 32px rgba(255, 152, 0, 0.4)',
              }
            }}
          >
            <CardContent sx={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', px: { xs: 3, sm: 3, md: 2 } }}>
              <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
                <Avatar sx={{ backgroundColor: 'rgba(255, 255, 255, 0.2)' }}>
                  <Assignment />
                </Avatar>
                <Typography variant="body2" sx={{ opacity: 0.8 }}>
                  Total
                </Typography>
              </Box>
              <Typography variant="h3" fontWeight="bold" mb={1}>
                {myAttendance.length}
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.8 }}>
                Attendance Records
              </Typography>
            </CardContent>
          </Card>
        </Box>
      </Box>
      <Grid container spacing={4}>

        {/* Recent Attendance */}
        <Grid item xs={12}>
          <Card sx={{ borderRadius: 3 }}>
            <CardContent sx={{ p: 3 }}>
              <Box display="flex" alignItems="center" mb={3}>
                <Avatar sx={{ backgroundColor: 'rgba(33, 150, 243, 0.1)', mr: 2 }}>
                  <Schedule />
                </Avatar>
                <Typography variant="h5" fontWeight="600">
                  Recent Attendance Records
                </Typography>
              </Box>
              
              <Divider sx={{ mb: 3 }} />
              
              {myAttendance.length === 0 ? (
                <Box textAlign="center" py={4}>
                  <Typography variant="body1" color="textSecondary">
                    No attendance records found
                  </Typography>
                </Box>
              ) : (
                <Box sx={{ maxHeight: 400, overflow: 'auto' }}>
                  {myAttendance.slice(0, 5).map((record, index) => (
                    <Card
                      key={index}
                      sx={{
                        mb: 2,
                        borderRadius: 2,
                        border: '1px solid #E3F2FD',
                        '&:hover': {
                          backgroundColor: '#F8F9FA',
                        }
                      }}
                    >
                      <CardContent sx={{ p: 2 }}>
                        <Grid container spacing={2} alignItems="center">
                          <Grid item xs={12} md={4}>
                            <Typography variant="body2" color="textSecondary" gutterBottom>
                              Course
                            </Typography>
                            <Typography variant="subtitle1" fontWeight="600">
                              {record.enrollment?.course?.courseName || 'Unknown Course'}
                            </Typography>
                          </Grid>
                          <Grid item xs={12} md={3}>
                            <Typography variant="body2" color="textSecondary" gutterBottom>
                              Date
                            </Typography>
                            <Typography variant="subtitle1">
                              {new Date(record.date).toLocaleDateString()}
                            </Typography>
                          </Grid>
                          <Grid item xs={12} md={3}>
                            <Typography variant="body2" color="textSecondary" gutterBottom>
                              Status
                            </Typography>
                            <Chip
                              label={record.status}
                              size="small"
                              sx={{
                                backgroundColor: record.status === 'Present' ? '#E8F5E8' :
                                                 record.status === 'Late' ? '#FFF3E0' : '#FFEBEE',
                                color: record.status === 'Present' ? '#2E7D32' :
                                      record.status === 'Late' ? '#EF6C00' : '#D32F2F',
                                fontWeight: 600,
                              }}
                            />
                          </Grid>
                          <Grid item xs={12} md={2}>
                            <Box>
                              <IconButton size="small" sx={{ color: '#2196F3', mr: 1 }}>
                                <Visibility />
                              </IconButton>
                              <IconButton 
                                size="small" 
                                sx={{ color: '#d32f2f' }}
                                onClick={() => handleDeleteAttendance(record.id)}
                              >
                                <Delete />
                              </IconButton>
                            </Box>
                          </Grid>
                        </Grid>
                      </CardContent>
                    </Card>
                  ))}
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default StudentDashboard;