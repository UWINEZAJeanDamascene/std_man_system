import React, { useState, useEffect } from 'react';
import { Container, Typography, Button, Paper, Box, Dialog, DialogTitle, DialogContent, DialogActions, TextField, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Alert } from '@mui/material';
import { usersAPI } from '../services/api';

const Lecturers = () => {
  const [lecturers, setLecturers] = useState([]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => { fetchLecturers(); }, []);

  const fetchLecturers = async () => {
    try {
      const res = await usersAPI.getLecturers();
      // Normalize response: backend may return an error object (e.g. { error: 'Unauthorized' })
      if (Array.isArray(res.data)) {
        setLecturers(res.data);
      } else {
        console.warn('Unexpected lecturers response', res.data);
        setLecturers([]);
        // show an error message if server returned an error shape
        if (res.data && typeof res.data === 'object') {
          setError(res.data.error || JSON.stringify(res.data));
        }
      }
    } catch (err) {
      console.error('Failed to fetch lecturers', err);
    }
  };

  const handleOpen = () => { setForm({ name: '', email: '', password: '' }); setOpen(true); setError(''); };
  const handleClose = () => { setOpen(false); setError(''); setSuccess(''); };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleCreate = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await usersAPI.createLecturer(form);
      setSuccess('Lecturer created');
      // append to list
      setLecturers(prev => [...prev, res.data]);
      setTimeout(() => handleClose(), 700);
    } catch (err) {
      console.error(err);
      if (err.response) {
        if (err.response.status === 403) setError('Forbidden: insufficient permission');
        else setError(err.response.data?.error || JSON.stringify(err.response.data));
      } else setError('Failed to create lecturer');
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4">Lecturers</Typography>
        <Button variant="contained" onClick={handleOpen}>Add Lecturer</Button>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Role</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {(Array.isArray(lecturers) ? lecturers : []).map(l => (
              <TableRow key={l.id}>
                <TableCell>{l.name}</TableCell>
                <TableCell>{l.email}</TableCell>
                <TableCell>{l.role}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle>Create Lecturer</DialogTitle>
        <DialogContent>
          <Box component="form" onSubmit={handleCreate} sx={{ mt: 1 }}>
            <TextField fullWidth label="Name" name="name" value={form.name} onChange={handleChange} margin="normal" required />
            <TextField fullWidth label="Email" name="email" type="email" value={form.email} onChange={handleChange} margin="normal" required />
            <TextField fullWidth label="Password" name="password" type="password" value={form.password} onChange={handleChange} margin="normal" required />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={handleCreate} variant="contained">Create</Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default Lecturers;
