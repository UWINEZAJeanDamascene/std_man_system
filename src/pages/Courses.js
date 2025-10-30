import React, { useState, useEffect } from 'react';
import { Container, Typography, Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Dialog, DialogTitle, DialogContent, DialogActions, TextField, Box, IconButton, Alert, Select, MenuItem, FormControl, InputLabel } from '@mui/material';
import PersonRemoveIcon from '@mui/icons-material/PersonRemove';
import { Add, Edit, Delete, PersonAdd } from '@mui/icons-material';
import { coursesAPI, studentsAPI, usersAPI } from '../services/api';

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [students, setStudents] = useState([]);
  const [lecturers, setLecturers] = useState([]);
  const [open, setOpen] = useState(false);
  const [enrollOpen, setEnrollOpen] = useState(false);
  const [lecturerDialogOpen, setLecturerDialogOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [formData, setFormData] = useState({
    courseName: '',
    lecturerId: ''
  });
  const [lecturerFormData, setLecturerFormData] = useState({
    name: '',
    email: '',
    password: ''
  });
  const [enrollData, setEnrollData] = useState({
    studentId: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const rawRole = localStorage.getItem('role') || '';
  const parseRoles = (raw) => {
    let roles = [];
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) roles = parsed;
      else if (typeof parsed === 'object' && parsed !== null) roles = Object.values(parsed);
      else roles = [parsed];
    } catch (e) {
      roles = raw.split(',').map(r => r.trim()).filter(Boolean);
    }
    return roles.map(r => (r || '').toString().replace(/^ROLE_/, '').toUpperCase());
  };
  const roles = parseRoles(rawRole);
  const isLecturerOrAdmin = roles.includes('LECTURER') || roles.includes('ADMIN');
  const isStudent = roles.includes('STUDENT');

  useEffect(() => {
    fetchCourses();
    fetchStudents();
    fetchLecturers();
  }, []);

  const fetchCourses = async () => {
    try {
      const response = await coursesAPI.getAll();
      setCourses(response.data);
    } catch (error) {
      setError('Failed to fetch courses');
    }
  };

  const fetchStudents = async () => {
    try {
      const response = await studentsAPI.getAll();
      setStudents(response.data);
    } catch (error) {
      console.error('Failed to fetch students');
    }
  };

  const fetchLecturers = async () => {
    try {
      const response = await usersAPI.getLecturers();
      // Normalize the response to an array to avoid runtime errors when backend
      // returns an object (for example an error payload) instead of an array.
      const data = response && response.data ? response.data : [];
      setLecturers(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Failed to fetch lecturers');
    }
  };

  const handleOpenDialog = (course = null) => {
    setEditingCourse(course);
    if (course) {
      setFormData({
        courseName: course.courseName,
        lecturerId: course.lecturer ? course.lecturer.id : ''
      });
    } else {
      setFormData({
        courseName: '',
        lecturerId: ''
      });
    }
    setOpen(true);
  };

  const handleCloseDialog = () => {
    setOpen(false);
    setEditingCourse(null);
    setError('');
    setSuccess('');
  };

  const handleOpenLecturerDialog = () => {
    setLecturerFormData({
      name: '',
      email: '',
      password: ''
    });
    setLecturerDialogOpen(true);
  };

  const handleCloseLecturerDialog = () => {
    setLecturerDialogOpen(false);
    setError('');
    setSuccess('');
  };

  const handleCreateLecturer = async (e) => {
    e.preventDefault();
    try {
      const resp = await usersAPI.createLecturer(lecturerFormData);
      const newLecturer = resp.data;
      setSuccess('Lecturer created successfully');
      // Add the new lecturer into local state and auto-select them in the course form
      setLecturers(prev => [...prev, newLecturer]);
      setFormData(prev => ({ ...prev, lecturerId: newLecturer.id ? String(newLecturer.id) : '' }));
      setTimeout(() => {
        handleCloseLecturerDialog();
      }, 700);
    } catch (error) {
      console.error('Lecturer creation error:', error);
      if (error.response) {
        if (error.response.status === 403) {
          setError('Forbidden: you need Lecturer or Admin role to create a lecturer');
        } else if (error.response.data) {
          setError(error.response.data.error || JSON.stringify(error.response.data));
        } else {
          setError('Failed to create lecturer');
        }
      } else {
        setError('Failed to create lecturer');
      }
    }
  };

  const handleOpenEnrollDialog = (course) => {
    const role = localStorage.getItem('role') || '';
    // If current user is a student, enroll them directly
    if (role.includes('STUDENT')) {
      handleEnrollSelf(course.id);
      return;
    }
    setSelectedCourse(course);
    setEnrollData({ studentId: '' });
    setEnrollOpen(true);
  };

  const handleCloseEnrollDialog = () => {
    setEnrollOpen(false);
    setSelectedCourse(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Validate lecturer selected — every course must have a lecturer
    if (!formData.lecturerId) {
      setError('Please select a lecturer for the course');
      return;
    }

    try {
      const courseData = {
        courseName: formData.courseName,
        lecturer: formData.lecturerId ? { id: parseInt(formData.lecturerId) } : null
      };

      // Require a token (user must be logged in)
      const token = localStorage.getItem('token');
      if (!token) {
        setError('You must be logged in to create or update courses');
        return;
      }

      if (editingCourse) {
        await coursesAPI.update(editingCourse.id, courseData);
        setSuccess('Course updated successfully');
      } else {
        await coursesAPI.create(courseData);
        setSuccess('Course created successfully');
      }
      fetchCourses();
      setTimeout(() => {
        handleCloseDialog();
      }, 1500);
    } catch (error) {
      console.error('Course save error:', error);
      if (error.response) {
        const data = error.response.data;
        if (data && typeof data === 'object' && data.error) setError(data.error);
        else if (typeof data === 'string' && data.length) setError(data);
        else setError('Failed to save course');
      } else {
        setError('Failed to save course');
      }
    }
  };

  const handleEnroll = async (e) => {
    e.preventDefault();
    try {
      await coursesAPI.enrollStudent(selectedCourse.id, parseInt(enrollData.studentId));
      setSuccess('Student enrolled successfully');
      fetchCourses();
      setTimeout(() => {
        handleCloseEnrollDialog();
      }, 1500);
    } catch (error) {
      setError('Failed to enroll student');
    }
  };

  const handleEnrollSelf = async (courseId) => {
    try {
      await coursesAPI.enrollSelf(courseId);
      setSuccess('Enrolled successfully');
      fetchCourses();
    } catch (error) {
      setError('Failed to enroll yourself');
    }
  };

  const handleUnenrollSelf = async (courseId) => {
    if (window.confirm('Are you sure you want to unenroll from this course?')) {
      try {
        await coursesAPI.unenrollSelf(courseId);
        setSuccess('Unenrolled successfully');
        fetchCourses();
      } catch (error) {
        setError('Failed to unenroll from course');
      }
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this course?')) {
      try {
        await coursesAPI.delete(id);
        setSuccess('Course deleted successfully');
        fetchCourses();
      } catch (error) {
        setError('Failed to delete course');
      }
    }
  };

  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4, px: { xs: 2, sm: 3 } }}>
      {/* Header Section */}
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems={{ xs: 'flex-start', sm: 'center' }}
        mb={4}
        sx={{ flexDirection: { xs: 'column', sm: 'row' }, gap: 2 }}
      >
        <Box>
          <Typography
            variant="h3"
            component="h1"
            sx={{
              fontWeight: 700,
              background: 'linear-gradient(135deg, #FF9800 0%, #F57C00 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              mb: 1
            }}
          >
            Course Management
          </Typography>
          <Typography variant="h6" color="textSecondary" sx={{ fontWeight: 400 }}>
            Organize courses, manage lecturers, and handle enrollments
          </Typography>
        </Box>
        {isLecturerOrAdmin && (
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={() => handleOpenDialog()}
            sx={{
              px: 3,
              py: 1.5,
              borderRadius: 2,
              fontWeight: 600,
              textTransform: 'none',
              background: 'linear-gradient(135deg, #FF9800 0%, #F57C00 100%)',
              boxShadow: '0px 4px 12px rgba(255, 152, 0, 0.3)',
              '&:hover': {
                background: 'linear-gradient(135deg, #F57C00 0%, #EF6C00 100%)',
                boxShadow: '0px 8px 24px rgba(255, 152, 0, 0.4)',
                transform: 'translateY(-1px)',
              }
            }}
          >
            Add Course
          </Button>
        )}
      </Box>

      {error && (
        <Alert
          severity="error"
          sx={{
            mb: 3,
            borderRadius: 2,
            border: '1px solid rgba(244, 67, 54, 0.3)',
            backgroundColor: 'rgba(244, 67, 54, 0.08)',
          }}
        >
          {error}
        </Alert>
      )}
      
      {success && (
        <Alert
          severity="success"
          sx={{
            mb: 3,
            borderRadius: 2,
            border: '1px solid rgba(76, 175, 80, 0.3)',
            backgroundColor: 'rgba(76, 175, 80, 0.08)',
          }}
        >
          {success}
        </Alert>
      )}

      <TableContainer 
        component={Paper} 
        sx={{ 
          borderRadius: 3,
          border: '1px solid rgba(0, 0, 0, 0.08)',
          boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.05)',
          overflow: 'auto',
          maxHeight: '70vh',
          '&::-webkit-scrollbar': {
            height: 10,
            width: 10,
          },
          '&::-webkit-scrollbar-track': {
            backgroundColor: '#f1f1f1',
          },
          '&::-webkit-scrollbar-thumb': {
            backgroundColor: '#888',
            borderRadius: 5,
          },
        }}
      >
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Course Name</TableCell>
              <TableCell>Lecturer</TableCell>
              <TableCell>Enrolled Students</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {courses.map((course) => (
              <TableRow key={course.id}>
                <TableCell>{course.courseName}</TableCell>
                <TableCell>{course.lecturer ? course.lecturer.name : 'N/A'}</TableCell>
                <TableCell>{course.students ? course.students.length : 0}</TableCell>
                <TableCell>
                  {isLecturerOrAdmin && (
                    <>
                      <IconButton onClick={() => handleOpenDialog(course)}>
                        <Edit />
                      </IconButton>
                      <IconButton onClick={() => handleOpenEnrollDialog(course)}>
                        <PersonAdd />
                      </IconButton>
                      <IconButton onClick={() => handleDelete(course.id)}>
                        <Delete />
                      </IconButton>
                    </>
                  )}
                  {isStudent && (
                    <>
                      {course.students?.some(student => student.email === localStorage.getItem('email')) ? (
                        <Button 
                          variant="outlined" 
                          color="error"
                          onClick={() => handleUnenrollSelf(course.id)}
                          startIcon={<PersonRemoveIcon />}
                        >
                          Unenroll
                        </Button>
                      ) : (
                        <Button 
                          variant="contained" 
                          color="primary"
                          onClick={() => handleOpenEnrollDialog(course)}
                          startIcon={<PersonAdd />}
                        >
                          Enroll
                        </Button>
                      )}
                    </>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Course Dialog */}
      <Dialog open={open} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <DialogTitle>{editingCourse ? 'Edit Course' : 'Add Course'}</DialogTitle>
        <DialogContent>
          <Box component="form" onSubmit={handleSubmit} sx={{ mt: 1 }}>
            <TextField
              fullWidth
              label="Course Name"
              name="courseName"
              value={formData.courseName}
              onChange={(e) => setFormData({...formData, courseName: e.target.value})}
              margin="normal"
              required
            />
            <FormControl fullWidth margin="normal">
              <Box display="flex" gap={1}>
                <Select
                  fullWidth
                  value={formData.lecturerId}
                  onChange={(e) => setFormData({...formData, lecturerId: e.target.value})}
                  label="Lecturer"
                  required
                >
                  {(Array.isArray(lecturers) ? lecturers : []).map((lec) => (
                    <MenuItem key={lec.id} value={lec.id}>{lec.name} ({lec.email})</MenuItem>
                  ))}
                </Select>
                {/* Only show 'Add New' for users with LECTURER or ADMIN role */}
                {isLecturerOrAdmin && (
                  <Button
                    variant="outlined"
                    onClick={(e) => {
                      e.preventDefault();
                      handleOpenLecturerDialog();
                    }}
                  >
                    Add New
                  </Button>
                )}
              </Box>
            </FormControl>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancel</Button>
          <Button onClick={handleSubmit} variant="contained">
            {editingCourse ? 'Update' : 'Create'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Create Lecturer Dialog */}
      <Dialog open={lecturerDialogOpen} onClose={handleCloseLecturerDialog} maxWidth="sm" fullWidth>
        <DialogTitle>Create New Lecturer</DialogTitle>
        <DialogContent>
          <Box component="form" onSubmit={handleCreateLecturer} sx={{ mt: 1 }}>
            <TextField
              fullWidth
              label="Name"
              name="name"
              value={lecturerFormData.name}
              onChange={(e) => setLecturerFormData({...lecturerFormData, name: e.target.value})}
              margin="normal"
              required
            />
            <TextField
              fullWidth
              label="Email"
              name="email"
              type="email"
              value={lecturerFormData.email}
              onChange={(e) => setLecturerFormData({...lecturerFormData, email: e.target.value})}
              margin="normal"
              required
            />
            <TextField
              fullWidth
              label="Password"
              name="password"
              type="password"
              value={lecturerFormData.password}
              onChange={(e) => setLecturerFormData({...lecturerFormData, password: e.target.value})}
              margin="normal"
              required
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseLecturerDialog}>Cancel</Button>
          <Button onClick={handleCreateLecturer} variant="contained">
            Create Lecturer
          </Button>
        </DialogActions>
      </Dialog>

      {/* Enroll Student Dialog */}
      <Dialog open={enrollOpen} onClose={handleCloseEnrollDialog} maxWidth="sm" fullWidth>
        <DialogTitle>Enroll Student in {selectedCourse?.courseName}</DialogTitle>
        <DialogContent>
          <Box component="form" onSubmit={handleEnroll} sx={{ mt: 1 }}>
            <FormControl fullWidth margin="normal">
              <InputLabel>Student</InputLabel>
              <Select
                value={enrollData.studentId}
                onChange={(e) => setEnrollData({...enrollData, studentId: e.target.value})}
                required
              >
                {students.map((student) => (
                  <MenuItem key={student.id} value={student.id}>
                    {student.name} ({student.email})
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseEnrollDialog}>Cancel</Button>
          <Button onClick={handleEnroll} variant="contained">
            Enroll
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default Courses;