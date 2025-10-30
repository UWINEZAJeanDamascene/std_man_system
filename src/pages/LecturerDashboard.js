import React, { useState, useEffect } from 'react';
import {
  Container,
  Grid,
  Paper,
  Typography,
  Box,
  Card,
  CardContent,
  Button,
  Avatar,
  IconButton,
  CircularProgress,
  Chip,
  Divider
} from '@mui/material';
import {
  People,
  Book,
  Assignment,
  TrendingUp,
  Add,
  BarChart,
  Visibility,
  Schedule,
  School,
  EmojiEvents,
  WorkspacePremium
} from '@mui/icons-material';
import { attendanceAPI, coursesAPI, studentsAPI } from '../services/api';
import { useNavigate } from 'react-router-dom';

const LecturerDashboard = () => {
  const [totalStudents, setTotalStudents] = useState(0);
  const [totalCourses, setTotalCourses] = useState(0);
  const [totalAttendance, setTotalAttendance] = useState(0);
  const [recentAttendance, setRecentAttendance] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const lecturerId = localStorage.getItem('userId');
  const navigate = useNavigate();

  // Get user info for welcome message
  const getUserName = () => {
    return localStorage.getItem('name') || 'Lecturer';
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
        console.log('Lecturer ID:', lecturerId);
        
        // Fetch lecturer's courses
        const coursesResponse = await coursesAPI.getByLecturer(lecturerId);
        const courses = coursesResponse.data || [];
        console.log('Lecturer courses:', courses);
        
        setTotalCourses(courses.length);
        const courseIds = courses.map(course => course.id);

        // Calculate unique students from courses' students arrays
        const uniqueStudents = new Set();
        courses.forEach(course => {
          const studs = course.students || [];
          studs.forEach(s => uniqueStudents.add(s.id));
        });
        setTotalStudents(uniqueStudents.size);
        console.log('Unique students count:', uniqueStudents.size);

        // Fetch attendance records for each course and aggregate
        const attendanceResponses = await Promise.all(
          courseIds.map(id => attendanceAPI.getAllByCourse(id).catch(() => ({ data: [] })))
        );
        const allAttendance = attendanceResponses.flatMap(r => r.data || []);
        
        // sort by date desc
        allAttendance.sort((a, b) => new Date(b.date) - new Date(a.date));
        setRecentAttendance(allAttendance.slice(0, 5));
        setTotalAttendance(allAttendance.length);
        
        console.log('Total attendance records:', allAttendance.length);
        console.log('Recent attendance:', allAttendance.slice(0, 5));
        
      } catch (err) {
        console.error('Error fetching dashboard data:', err);
        if (err.response && err.response.status === 401) setError('Unauthorized: please log in');
        else if (err.response && err.response.status === 403) setError('Forbidden: you do not have permission');
        else setError('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [lecturerId]);

  const quickActions = [
    {
      title: "Take Attendance",
      description: "Mark attendance for today's classes",
      action: () => navigate('/attendance'),
      icon: <Assignment />,
      color: '#4CAF50',
      bgColor: 'rgba(76, 175, 80, 0.1)',
    },
    {
      title: "Manage Courses",
      description: "View and manage your courses",
      action: () => navigate('/courses'),
      icon: <Book />,
      color: '#2196F3',
      bgColor: 'rgba(33, 150, 243, 0.1)',
    },
    {
      title: "Generate Reports",
      description: "View attendance reports and analytics",
      action: () => navigate('/reports'),
      icon: <BarChart />,
      color: '#FF9800',
      bgColor: 'rgba(255, 152, 0, 0.1)',
    },
  ];


  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4, display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '50vh' }}>
        <CircularProgress size={60} />
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={4}>
        <Typography
          variant="h3"
          sx={{
            fontWeight: 700,
            background: 'linear-gradient(135deg, #2196F3 0%, #1976D2 100%)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          Lecturer Dashboard
        </Typography>
        
        {/* Welcome Message Text - Centered */}
        <Box
          textAlign="center"
          sx={{
            display: { xs: 'none', md: 'block' }
          }}
        >
          <Typography variant="h6" fontWeight="600" color="textSecondary">
            {getCurrentTime()}, {getUserName()}!
          </Typography>
        </Box>
      </Box>
      
      <Grid container spacing={4}>
        {/* Summary Stats */}
        <Grid item xs={12} md={4}>
          <Box display="flex" justifyContent="center">
            <Card
              sx={{
                height: 250,
                width: 400,
                maxWidth: 350,
                background: 'linear-gradient(135deg, #9C27B0 0%, #7B1FA2 100%)',
                color: 'white',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                borderRadius: 4,
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: '0px 12px 32px rgba(156, 39, 176, 0.4)',
                }
              }}
            >
              <CardContent sx={{
                p: 3,
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                textAlign: 'center'
              }}>
                <Avatar sx={{
                  backgroundColor: 'rgba(255, 255, 255, 0.2)',
                  width: 80,
                  height: 80,
                  mb: 2
                }}>
                  <People sx={{ fontSize: 40 }} />
                </Avatar>
                <Typography variant="h1" fontWeight="bold" mb={2}>
                  {totalStudents}
                </Typography>
                <Typography variant="h6" sx={{ opacity: 0.9 }}>
                  Students Enrolled
                </Typography>
              </CardContent>
            </Card>
          </Box>
        </Grid>
        
        <Grid item xs={12} md={4}>
          <Box display="flex" justifyContent="center">
            <Card
              sx={{
                height: 250,
                width: 400,
                maxWidth: 350,
                background: 'linear-gradient(135deg, #2196F3 0%, #1976D2 100%)',
                color: 'white',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                borderRadius: 4,
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: '0px 12px 32px rgba(33, 150, 243, 0.4)',
                }
              }}
            >
              <CardContent sx={{
                p: 3,
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                textAlign: 'center'
              }}>
                <Avatar sx={{
                  backgroundColor: 'rgba(255, 255, 255, 0.2)',
                  width: 80,
                  height: 80,
                  mb: 2
                }}>
                  <School sx={{ fontSize: 40 }} />
                </Avatar>
                <Typography variant="h1" fontWeight="bold" mb={2}>
                  {totalCourses}
                </Typography>
                <Typography variant="h6" sx={{ opacity: 0.9 }}>
                  Courses Teaching
                </Typography>
              </CardContent>
            </Card>
          </Box>
        </Grid>
        
        <Grid item xs={12} md={4}>
          <Box display="flex" justifyContent="center">
            <Card
              sx={{
                height: 250,
                width: 400,
                maxWidth: 350,
                background: 'linear-gradient(135deg, #FF9800 0%, #F57C00 100%)',
                color: 'white',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                borderRadius: 4,
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: '0px 12px 32px rgba(255, 152, 0, 0.4)',
                }
              }}
            >
              <CardContent sx={{
                p: 3,
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                textAlign: 'center'
              }}>
                <Avatar sx={{
                  backgroundColor: 'rgba(255, 255, 255, 0.2)',
                  width: 80,
                  height: 80,
                  mb: 2
                }}>
                  <Assignment sx={{ fontSize: 40 }} />
                </Avatar>
                <Typography variant="h1" fontWeight="bold" mb={2}>
                  {totalAttendance}
                </Typography>
                <Typography variant="h6" sx={{ opacity: 0.9 }}>
                  Attendance Records
                </Typography>
              </CardContent>
            </Card>
          </Box>
        </Grid>

        {/* Quick Actions */}
        <Grid item xs={12}>
          <Card sx={{ borderRadius: 3 }}>
            <CardContent sx={{ p: 3 }}>
              <Box display="flex" alignItems="center" mb={3}>
                <Avatar sx={{ backgroundColor: 'rgba(33, 150, 243, 0.1)', mr: 2 }}>
                  <TrendingUp />
                </Avatar>
                <Typography variant="h5" fontWeight="600">
                  Quick Actions
                </Typography>
              </Box>
              
              <Divider sx={{ mb: 3 }} />
              
              <Grid container spacing={4}>
                {quickActions.map((action, index) => (
                  <Grid item xs={12} md={6} lg={4} key={index}>
                    <Card
                      sx={{
                        height: '100%',
                        minHeight: 200,
                        borderRadius: 3,
                        border: '1px solid #E3F2FD',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          transform: 'translateY(-4px)',
                          boxShadow: '0px 12px 32px rgba(33, 150, 243, 0.25)',
                        }
                      }}
                      onClick={action.action}
                    >
                      <CardContent sx={{
                        textAlign: 'center',
                        p: 4,
                        height: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        alignItems: 'center'
                      }}>
                        <Avatar
                          sx={{
                            backgroundColor: action.bgColor,
                            color: action.color,
                            mx: 'auto',
                            mb: 3,
                            width: 72,
                            height: 72
                          }}
                        >
                          {action.icon}
                        </Avatar>
                        <Typography variant="h5" gutterBottom fontWeight="600" mb={2}>
                          {action.title}
                        </Typography>
                        <Typography variant="body1" color="textSecondary" sx={{ maxWidth: '80%' }}>
                          {action.description}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </Card>
        </Grid>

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
              
              {recentAttendance.length === 0 ? (
                <Box textAlign="center" py={4}>
                  <Typography variant="body1" color="textSecondary">
                    No attendance records found
                  </Typography>
                </Box>
              ) : (
                <Box sx={{ maxHeight: 400, overflow: 'auto' }}>
                  {recentAttendance.map((record, index) => (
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
                          <Grid item xs={12} md={3}>
                            <Typography variant="body2" color="textSecondary" gutterBottom>
                              Student
                            </Typography>
                            <Typography variant="subtitle1" fontWeight="600">
                              {record.enrollment?.student?.name || 'Unknown Student'}
                            </Typography>
                          </Grid>
                          <Grid item xs={12} md={3}>
                            <Typography variant="body2" color="textSecondary" gutterBottom>
                              Course
                            </Typography>
                            <Typography variant="subtitle1">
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
                          <Grid item xs={12} md={2}>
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
                          <Grid item xs={12} md={1}>
                            <IconButton size="small" sx={{ color: '#2196F3' }}>
                              <Visibility />
                            </IconButton>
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

export default LecturerDashboard;