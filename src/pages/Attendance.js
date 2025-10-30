import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Typography, Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Box, Alert, Select, MenuItem, FormControl, InputLabel, TextField } from '@mui/material';
import { Save } from '@mui/icons-material';
import { coursesAPI, attendanceAPI } from '../services/api';

const Attendance = () => {
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState('');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [students, setStudents] = useState([]);
  const [attendanceData, setAttendanceData] = useState([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    // Restrict attendance page to lecturers/admins only
    const raw = localStorage.getItem('role') || '';
    let roles = [];
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) roles = parsed;
      else if (typeof parsed === 'object' && parsed !== null) roles = Object.values(parsed);
      else roles = [parsed];
    } catch (e) {
      roles = raw.split(',').map(r => r.trim()).filter(Boolean);
    }
    roles = roles.map(r => (r || '').toString().replace(/^ROLE_/, '').toUpperCase());
    const isLecturerOrAdmin = roles.includes('LECTURER') || roles.includes('ADMIN');
    if (!isLecturerOrAdmin) {
      // Students should not access the attendance marking page
      navigate('/dashboard');
      return;
    }

    fetchCourses();
  }, [navigate]);

  const fetchCourses = async () => {
    try {
      const response = await coursesAPI.getAll();
      setCourses(response.data);
    } catch (error) {
      setError('Failed to fetch courses');
    }
  };

  const handleCourseChange = async (courseId) => {
    setSelectedCourse(courseId);
    if (courseId) {
      try {
        const courseResponse = await coursesAPI.getById(courseId);
        const course = courseResponse.data;
        setStudents(course.students || []);

        // Initialize attendance data
        const initialAttendance = (course.students || []).map(student => ({
          studentId: student.id,
          status: 'Present' // Default to present
        }));
        setAttendanceData(initialAttendance);

        // Check if attendance already exists for this date
        const attendanceResponse = await attendanceAPI.getByCourseAndDate(courseId, selectedDate);
        if (attendanceResponse.data && attendanceResponse.data.length > 0) {
          const existingAttendance = attendanceResponse.data.map(record => ({
            studentId: record.student.id,
            status: record.status
          }));
          setAttendanceData(existingAttendance);
        }
      } catch (error) {
        setError('Failed to load course students');
      }
    } else {
      setStudents([]);
      setAttendanceData([]);
    }
  };

  const handleDateChange = async (date) => {
    setSelectedDate(date);
    if (selectedCourse && date) {
      try {
        const attendanceResponse = await attendanceAPI.getByCourseAndDate(selectedCourse, date);
        if (attendanceResponse.data && attendanceResponse.data.length > 0) {
          const existingAttendance = attendanceResponse.data.map(record => ({
            studentId: record.student.id,
            status: record.status
          }));
          setAttendanceData(existingAttendance);
        } else {
          // Reset to default if no attendance exists for this date
          const defaultAttendance = students.map(student => ({
            studentId: student.id,
            status: 'Present'
          }));
          setAttendanceData(defaultAttendance);
        }
      } catch (error) {
        console.error('Failed to load attendance for date');
      }
    }
  };

  const handleStatusChange = (studentId, status) => {
    setAttendanceData(prevData =>
      prevData.map(item =>
        item.studentId === studentId ? { ...item, status } : item
      )
    );
  };

  const handleSaveAttendance = async () => {
    try {
      await attendanceAPI.markAttendance(selectedCourse, attendanceData);
      setSuccess('Attendance saved successfully');
      setTimeout(() => setSuccess(''), 3000);
    } catch (error) {
      console.error('markAttendance error:', error);
      const msg = error?.response?.data?.message || error?.message || 'Failed to save attendance';
      setError(msg);
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Mark Attendance
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

      <Box display="flex" gap={2} mb={3}>
        <FormControl sx={{ minWidth: 200 }}>
          <InputLabel>Select Course</InputLabel>
          <Select
            value={selectedCourse}
            onChange={(e) => handleCourseChange(e.target.value)}
            label="Select Course"
          >
            {courses.map((course) => (
              <MenuItem key={course.id} value={course.id}>
                {course.courseName}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <TextField
          type="date"
          label="Date"
          value={selectedDate}
          onChange={(e) => handleDateChange(e.target.value)}
          InputLabelProps={{ shrink: true }}
        />

        {selectedCourse && (
          <Button
            variant="contained"
            startIcon={<Save />}
            onClick={handleSaveAttendance}
          >
            Save Attendance
          </Button>
        )}
      </Box>

      {students.length > 0 && (
        <TableContainer 
          component={Paper}
          sx={{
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
                <TableCell>Student Name</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Class</TableCell>
                <TableCell>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {students.map((student) => {
                const attendanceRecord = attendanceData.find(
                  record => record.studentId === student.id
                );
                return (
                  <TableRow key={student.id}>
                    <TableCell>{student.name}</TableCell>
                    <TableCell>{student.email}</TableCell>
                    <TableCell>{student.studentClass}</TableCell>
                    <TableCell>
                      <Select
                        value={attendanceRecord ? attendanceRecord.status : 'Present'}
                        onChange={(e) => handleStatusChange(student.id, e.target.value)}
                        size="small"
                        sx={{ minWidth: 120 }}
                      >
                        <MenuItem value="Present">Present</MenuItem>
                        <MenuItem value="Absent">Absent</MenuItem>
                        <MenuItem value="Late">Late</MenuItem>
                      </Select>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {selectedCourse && students.length === 0 && (
        <Typography variant="body1" color="textSecondary">
          No students enrolled in this course.
        </Typography>
      )}
    </Container>
  );
};

export default Attendance;