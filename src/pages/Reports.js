import React, { useState, useEffect } from 'react';
import { Container, Typography, Box, Alert, Card, CardContent, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Select, MenuItem, FormControl, InputLabel, Button } from '@mui/material';
import { reportsAPI, studentsAPI, coursesAPI } from '../services/api';

const Reports = () => {
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState('');
  const [selectedCourse, setSelectedCourse] = useState('');
  const [studentReport, setStudentReport] = useState(null);
  const [courseReport, setCourseReport] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchStudents();
    fetchCourses();
  }, []);

  const fetchStudents = async () => {
    try {
      const response = await studentsAPI.getAll();
      setStudents(response.data);
    } catch (error) {
      console.error('Failed to fetch students');
    }
  };

  const fetchCourses = async () => {
    try {
      const response = await coursesAPI.getAll();
      setCourses(response.data);
    } catch (error) {
      console.error('Failed to fetch courses');
    }
  };

  const handleStudentReport = async () => {
    if (!selectedStudent) return;
    setLoading(true);
    setError('');
    try {
      const response = await reportsAPI.getStudentReport(selectedStudent);
      if (!response.data) {
        setError('No data found for selected student');
        setStudentReport(null);
        return;
      }
      setStudentReport(response.data);
      setCourseReport(null);
    } catch (error) {
      console.error('Student report error:', error);
      setError('Failed to generate student report: ' + (error.response?.data?.message || error.message || 'Unknown error'));
      setStudentReport(null);
    } finally {
      setLoading(false);
    }
  };

  const handleCourseReport = async () => {
    if (!selectedCourse) return;
    setLoading(true);
    setError('');
    try {
      const response = await reportsAPI.getCourseReport(selectedCourse);
      if (!response.data) {
        setError('No data found for selected course');
        setCourseReport(null);
        return;
      }
      setCourseReport(response.data);
      setStudentReport(null);
    } catch (error) {
      console.error('Course report error:', error);
      setError('Failed to generate course report: ' + (error.response?.data?.message || error.message || 'Unknown error'));
      setCourseReport(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Attendance Reports
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      <Box display="flex" gap={2} mb={4}>
        <FormControl sx={{ minWidth: 200 }}>
          <InputLabel>Select Student</InputLabel>
          <Select
            value={selectedStudent}
            onChange={(e) => setSelectedStudent(e.target.value)}
            label="Select Student"
          >
            {students.map((student) => (
              <MenuItem key={student.id} value={student.id}>
                {student.name} ({student.email})
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <Button
          variant="contained"
          onClick={handleStudentReport}
          disabled={!selectedStudent || loading}
        >
          Generate Student Report
        </Button>

        <FormControl sx={{ minWidth: 200 }}>
          <InputLabel>Select Course</InputLabel>
          <Select
            value={selectedCourse}
            onChange={(e) => setSelectedCourse(e.target.value)}
            label="Select Course"
          >
            {(courses || []).map((course) => (
              <MenuItem key={course?.id} value={course?.id}>
                {course?.courseName || 'Unnamed Course'}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <Button
          variant="contained"
          onClick={handleCourseReport}
          disabled={!selectedCourse || loading}
        >
          Generate Course Report
        </Button>
      </Box>

      {loading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mb: 4 }}>
          <Typography>Loading report...</Typography>
        </Box>
      )}

      {studentReport && !loading && (
        <Card sx={{ mb: 4 }}>
          <CardContent>
            <Typography variant="h5" component="h2" gutterBottom>
              Student Report: {studentReport.student.name}
            </Typography>
            <Typography variant="body1" gutterBottom>
              Email: {studentReport.student.email}
            </Typography>
            <Typography variant="body1" gutterBottom>
              Class: {studentReport.student.studentClass}
            </Typography>
            <Typography variant="h6" color="primary" gutterBottom>
              Overall Attendance: {studentReport.overallAttendancePercentage.toFixed(2)}%
            </Typography>

            <Typography variant="h6" gutterBottom sx={{ mt: 3 }}>
              Attendance Records
            </Typography>
            <TableContainer component={Paper}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Course</TableCell>
                    <TableCell>Date</TableCell>
                    <TableCell>Status</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {studentReport.attendanceRecords.length > 0 ? (
                    studentReport.attendanceRecords.map((record, index) => (
                      <TableRow key={index}>
                        <TableCell>{record.enrollment?.course?.courseName || 'Unknown Course'}</TableCell>
                        <TableCell>{record.date}</TableCell>
                        <TableCell>{record.status}</TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={3} align="center">No attendance records found</TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>
      )}

      {courseReport && (
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Course Report: {courseReport.course.courseName}
            </Typography>
            <Typography variant="body1" gutterBottom>
              Lecturer: {courseReport.course.lecturer ? courseReport.course.lecturer.name : 'N/A'}
            </Typography>

            <Typography variant="h6" gutterBottom sx={{ mt: 3 }}>
              Student Attendance Summary
            </Typography>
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
                    <TableCell>Attendance Percentage</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {courseReport.studentReports.map((report, index) => (
                    <TableRow key={index}>
                      <TableCell>{report.student.name}</TableCell>
                      <TableCell>{report.student.email}</TableCell>
                      <TableCell>{report.student.studentClass}</TableCell>
                      <TableCell>{report.attendancePercentage.toFixed(2)}%</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>
      )}
    </Container>
  );
};

export default Reports;