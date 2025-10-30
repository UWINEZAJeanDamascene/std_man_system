import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add JWT token to requests
api.interceptors.request.use(
  (config) => {
    // Don't add token for auth endpoints to avoid issues with invalid tokens
    if (!config.url.includes('/auth/')) {
      const token = localStorage.getItem('token');
      // Debug: log when interceptor runs and whether a token was found (dev only)
      // Remove or lower verbosity in production.
      if (token) {
        console.debug('Attaching JWT to request', config.method, config.url);
        config.headers.Authorization = `Bearer ${token}`;
      } else {
        console.debug('No JWT found in localStorage for request', config.method, config.url);
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
};

// Students API
export const studentsAPI = {
  getAll: () => api.get('/students'),
  getById: (id) => api.get(`/students/${id}`),
  getCurrent: () => api.get('/students/me'),
  create: (student) => api.post('/students', student),
  update: (id, student) => api.put(`/students/${id}`, student),
  delete: (id) => api.delete(`/students/${id}`),
  getByClass: (studentClass) => api.get(`/students/class/${studentClass}`),
};

// Courses API
export const coursesAPI = {
  getAll: () => api.get('/courses/all'),
  getById: (id) => api.get(`/courses/${id}`),
  create: (course) => api.post('/courses', course),
  update: (id, course) => api.put(`/courses/${id}`, course),
  delete: (id) => api.delete(`/courses/${id}`),
  getByLecturer: (lecturerId) => api.get(`/courses/lecturer/${lecturerId}`),
  enrollStudent: (courseId, studentId) => api.post(`/courses/${courseId}/enroll/${studentId}`),
  unenrollStudent: (courseId, studentId) => api.delete(`/courses/${courseId}/unenroll/${studentId}`),
  enrollSelf: (courseId) => api.post(`/courses/${courseId}/enroll-self`),
  unenrollSelf: (courseId) => api.delete(`/courses/${courseId}/unenroll-self`),
  assignLecturer: (courseId, userId) => api.put(`/courses/${courseId}/assign-lecturer/${userId}`),
};

// Attendance API
export const attendanceAPI = {
  getByCourseAndDate: (courseId, date) => api.get(`/attendance/course/${courseId}`, { params: { date } }),
  markAttendance: (courseId, attendanceData) => api.post(`/attendance/course/${courseId}`, attendanceData),
  getByStudent: (studentId) => api.get(`/attendance/student/${studentId}`),
  getAllByCourse: (courseId) => api.get(`/attendance/course/${courseId}/all`),
  update: (id, attendance) => api.put(`/attendance/${id}`, attendance),
  delete: (id) => api.delete(`/attendance/${id}`),
};

// Reports API
export const reportsAPI = {
  getStudentReport: (studentId) => api.get(`/reports/student/${studentId}`),
  getCourseReport: (courseId) => api.get(`/reports/course/${courseId}`),
};

// Users API
export const usersAPI = {
  getLecturers: () => api.get('/users/lecturers'),
  createLecturer: (user) => api.post('/users/create-lecturer', user),
};

export default api;