import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Typography, Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Dialog, DialogTitle, DialogContent, DialogActions, TextField, Box, IconButton, Alert } from '@mui/material';
import { Add, Edit, Delete } from '@mui/icons-material';
import { studentsAPI } from '../services/api';

const Students = () => {
  const navigate = useNavigate();
  const [students, setStudents] = useState([]);
  const [open, setOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    studentClass: '',
    phone: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isLecturerOrAdmin, setIsLecturerOrAdmin] = useState(false);
  const [currentUserId, setCurrentUserId] = useState(null);

  // Determine user role and redirect if not lecturer/admin
  useEffect(() => {
    const raw = localStorage.getItem('role') || '';
    let roles = [];
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) roles = parsed;
      else if (typeof parsed === 'object' && parsed !== null) roles = Object.values(parsed);
      else roles = [raw];
    } catch (e) {
      roles = raw.split(',').map(r => r.trim()).filter(Boolean);
    }
    roles = roles.map(r => (r || '').toString().replace(/^ROLE_/, '').toUpperCase());
    const hasAccess = roles.includes('LECTURER') || roles.includes('ADMIN');
    setIsLecturerOrAdmin(hasAccess);
    setCurrentUserId(localStorage.getItem('userId'));

    // If not lecturer/admin, redirect to dashboard
    if (!hasAccess) {
      navigate('/dashboard', { replace: true });
    }
  }, []);

  // Re-fetch students whenever role or current user id changes
  useEffect(() => {
    fetchStudents();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLecturerOrAdmin, currentUserId]);

  const fetchStudents = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        setError('You must be logged in to view students');
        return;
      }
      if (isLecturerOrAdmin) {
        const response = await studentsAPI.getAll();
        setStudents(response.data || []);
      } else {
        // If student, only fetch their own record. If we don't have the id yet, skip.
        if (!currentUserId) return;
        const response = await studentsAPI.getById(currentUserId);
        if (response && response.data) setStudents([response.data]);
        else setStudents([]);
      }
    } catch (error) {
      // Provide more context when possible
      console.error('fetchStudents error:', error);
      if (error.response && error.response.status === 403) setError('Forbidden: you do not have permission to view students');
      else if (error.response && error.response.status === 401) setError('Unauthorized: please log in');
      else setError('Failed to fetch students');
    }
  };

  const handleOpenDialog = (student = null) => {
    setEditingStudent(student);
    if (student) {
      setFormData({
        name: student.name,
        email: student.email,
        studentClass: student.studentClass,
        phone: student.phone
      });
    } else {
      setFormData({
        name: '',
        email: '',
        studentClass: '',
        phone: ''
      });
    }
    setOpen(true);
  };

  const handleCloseDialog = () => {
    setOpen(false);
    setEditingStudent(null);
    setError('');
    setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingStudent) {
        await studentsAPI.update(editingStudent.id, formData);
        setSuccess('Student updated successfully');
      } else {
        await studentsAPI.create(formData);
        setSuccess('Student created successfully');
      }
      fetchStudents();
      setTimeout(() => {
        handleCloseDialog();
      }, 1500);
    } catch (error) {
      setError('Failed to save student');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      try {
        await studentsAPI.delete(id);
        setSuccess('Student deleted successfully');
        fetchStudents();
      } catch (error) {
        setError('Failed to delete student');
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
              background: 'linear-gradient(135deg, #2196F3 0%, #1976D2 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              mb: 1
            }}
          >
            Students Management
          </Typography>
          <Typography variant="h6" color="textSecondary" sx={{ fontWeight: 400 }}>
            Manage student profiles and information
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
              background: 'linear-gradient(135deg, #4CAF50 0%, #388E3C 100%)',
              boxShadow: '0px 4px 12px rgba(76, 175, 80, 0.3)',
              '&:hover': {
                background: 'linear-gradient(135deg, #388E3C 0%, #2E7D32 100%)',
                boxShadow: '0px 8px 24px rgba(76, 175, 80, 0.4)',
                transform: 'translateY(-1px)',
              }
            }}
          >
            Add Student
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
            <TableRow sx={{ backgroundColor: '#F8FAFC' }}>
              <TableCell
                sx={{
                  fontWeight: 600,
                  fontSize: '0.875rem',
                  color: '#475569',
                  py: 3,
                  borderBottom: '2px solid #E2E8F0'
                }}
              >
                Student Name
              </TableCell>
              <TableCell
                sx={{
                  fontWeight: 600,
                  fontSize: '0.875rem',
                  color: '#475569',
                  py: 3,
                  borderBottom: '2px solid #E2E8F0'
                }}
              >
                Email Address
              </TableCell>
              <TableCell
                sx={{
                  fontWeight: 600,
                  fontSize: '0.875rem',
                  color: '#475569',
                  py: 3,
                  borderBottom: '2px solid #E2E8F0'
                }}
              >
                Class
              </TableCell>
              <TableCell
                sx={{
                  fontWeight: 600,
                  fontSize: '0.875rem',
                  color: '#475569',
                  py: 3,
                  borderBottom: '2px solid #E2E8F0'
                }}
              >
                Phone Number
              </TableCell>
              <TableCell
                align="center"
                sx={{
                  fontWeight: 600,
                  fontSize: '0.875rem',
                  color: '#475569',
                  py: 3,
                  borderBottom: '2px solid #E2E8F0'
                }}
              >
                Actions
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {students.map((student, index) => (
              <TableRow
                key={student.id}
                sx={{
                  '&:hover': {
                    backgroundColor: '#F8FAFC',
                  },
                  transition: 'background-color 0.2s ease'
                }}
              >
                <TableCell sx={{ py: 2.5, borderBottom: '1px solid #E2E8F0' }}>
                  <Typography variant="body1" fontWeight={500}>
                    {student.name}
                  </Typography>
                </TableCell>
                <TableCell sx={{ py: 2.5, borderBottom: '1px solid #E2E8F0' }}>
                  <Typography variant="body2" color="textSecondary">
                    {student.email}
                  </Typography>
                </TableCell>
                <TableCell sx={{ py: 2.5, borderBottom: '1px solid #E2E8F0' }}>
                  <Typography variant="body2" sx={{
                    backgroundColor: '#E3F2FD',
                    color: '#1976D2',
                    px: 2,
                    py: 0.5,
                    borderRadius: 2,
                    fontWeight: 500,
                    display: 'inline-block'
                  }}>
                    {student.studentClass}
                  </Typography>
                </TableCell>
                <TableCell sx={{ py: 2.5, borderBottom: '1px solid #E2E8F0' }}>
                  <Typography variant="body2" color="textSecondary">
                    {student.phone || 'Not provided'}
                  </Typography>
                </TableCell>
                <TableCell align="center" sx={{ py: 2.5, borderBottom: '1px solid #E2E8F0' }}>
                  <Box display="flex" justifyContent="center" gap={1}>
                    <IconButton
                      onClick={() => handleOpenDialog(student)}
                      disabled={!isLecturerOrAdmin && student.id !== parseInt(currentUserId)}
                      sx={{
                        color: '#2196F3',
                        backgroundColor: 'rgba(33, 150, 243, 0.08)',
                        borderRadius: 2,
                        '&:hover': {
                          backgroundColor: 'rgba(33, 150, 243, 0.15)',
                          transform: 'scale(1.05)',
                        },
                        '&.Mui-disabled': {
                          display: 'none'
                        }
                      }}
                    >
                      <Edit />
                    </IconButton>
                    {isLecturerOrAdmin && (
                      <IconButton
                        onClick={() => handleDelete(student.id)}
                        sx={{
                          color: '#F44336',
                          backgroundColor: 'rgba(244, 67, 54, 0.08)',
                          borderRadius: 2,
                          '&:hover': {
                            backgroundColor: 'rgba(244, 67, 54, 0.15)',
                            transform: 'scale(1.05)',
                          }
                        }}
                      >
                        <Delete />
                      </IconButton>
                    )}
                  </Box>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog
        open={open}
        onClose={handleCloseDialog}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 3,
            boxShadow: '0px 20px 60px rgba(0, 0, 0, 0.15)',
          }
        }}
      >
        <DialogTitle sx={{
          background: 'linear-gradient(135deg, #2196F3 0%, #1976D2 100%)',
          color: 'white',
          fontWeight: 600,
          fontSize: '1.25rem',
          py: 2.5,
          px: 3,
          '& .MuiDialogTitle-root': {
            padding: '24px 32px',
          }
        }}>
          {editingStudent ? 'Edit Student Information' : 'Add New Student'}
        </DialogTitle>
        <DialogContent sx={{ p: 3 }}>
          <Box component="form" onSubmit={handleSubmit} sx={{ mt: 1 }}>
            <TextField
              fullWidth
              label="Full Name"
              name="name"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              margin="normal"
              required
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2,
                },
              }}
            />
            <TextField
              fullWidth
              label="Email Address"
              name="email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              margin="normal"
              required
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2,
                },
              }}
            />
            <TextField
              fullWidth
              label="Class/Grade"
              name="studentClass"
              value={formData.studentClass}
              onChange={(e) => setFormData({...formData, studentClass: e.target.value})}
              margin="normal"
              required
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2,
                },
              }}
            />
            <TextField
              fullWidth
              label="Phone Number"
              name="phone"
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
              margin="normal"
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2,
                },
              }}
            />
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 3, gap: 1 }}>
          <Button
            onClick={handleCloseDialog}
            sx={{
              borderRadius: 2,
              px: 3,
              textTransform: 'none',
              fontWeight: 500,
            }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            variant="contained"
            sx={{
              borderRadius: 2,
              px: 3,
              py: 1,
              textTransform: 'none',
              fontWeight: 600,
              background: 'linear-gradient(135deg, #4CAF50 0%, #388E3C 100%)',
              boxShadow: '0px 4px 12px rgba(76, 175, 80, 0.3)',
              '&:hover': {
                background: 'linear-gradient(135deg, #388E3C 0%, #2E7D32 100%)',
                boxShadow: '0px 8px 24px rgba(76, 175, 80, 0.4)',
                transform: 'translateY(-1px)',
              }
            }}
          >
            {editingStudent ? 'Update Student' : 'Create Student'}
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default Students;