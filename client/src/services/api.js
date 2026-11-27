/**
 * Study Mate Comprehensive API Client
 */

const API_BASE = '/api';

const getAuthHeaders = () => {
  const token = localStorage.getItem('studymate_token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

// 1. System Health
export const checkHealth = async () => {
  const res = await fetch(`${API_BASE}/health`);
  return await res.json();
};

export const getAIModels = async () => {
  const res = await fetch(`${API_BASE}/ai/models`);
  return await res.json();
};

// 2. Authentication & Profile
export const registerUser = async (userData) => {
  const res = await fetch(`${API_BASE}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData),
  });
  const data = await res.json();
  if (data.data?.token) localStorage.setItem('studymate_token', data.data.token);
  return data;
};

export const loginUser = async (credentials) => {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials),
  });
  const data = await res.json();
  if (data.data?.token) localStorage.setItem('studymate_token', data.data.token);
  return data;
};

export const getMe = async () => {
  const res = await fetch(`${API_BASE}/auth/me`, { headers: getAuthHeaders() });
  return await res.json();
};

export const updateProfile = async (profileData) => {
  const res = await fetch(`${API_BASE}/auth/profile`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(profileData),
  });
  return await res.json();
};

// 3. Subjects & Syllabus
export const getSubjects = async () => {
  const res = await fetch(`${API_BASE}/subjects`, { headers: getAuthHeaders() });
  return await res.json();
};

export const createSubject = async (subjectData) => {
  const res = await fetch(`${API_BASE}/subjects`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(subjectData),
  });
  return await res.json();
};

export const deleteSubject = async (id) => {
  const res = await fetch(`${API_BASE}/subjects/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });
  return await res.json();
};

// 4. Notes & Document RAG
export const getNotes = async (subject = '') => {
  const query = subject ? `?subject=${encodeURIComponent(subject)}` : '';
  const res = await fetch(`${API_BASE}/notes${query}`, { headers: getAuthHeaders() });
  return await res.json();
};

export const uploadNote = async (formData) => {
  const token = localStorage.getItem('studymate_token');
  const headers = token ? { Authorization: `Bearer ${token}` } : {};
  const res = await fetch(`${API_BASE}/notes/upload`, {
    method: 'POST',
    headers,
    body: formData,
  });
  return await res.json();
};

export const deleteNote = async (id) => {
  const res = await fetch(`${API_BASE}/notes/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });
  return await res.json();
};

// 5. AI Study Tutor
export const sendAIMessage = async ({ messages, difficulty = 'standard', subject = 'General Academics' }) => {
  const res = await fetch(`${API_BASE}/ai/chat`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({
      messages,
      difficulty,
      subject,
      stream: false,
      useRAG: true,
    }),
  });
  const data = await res.json();
  if (!res.ok || !data.success) {
    throw new Error(data.error || 'Failed to get study response from AI.');
  }
  return data.data;
};

// 6. Socratic Teaching Mode
export const startTeaching = async (subjectName, unitNumber = 1) => {
  const res = await fetch(`${API_BASE}/teaching/start`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({ subjectName, unitNumber }),
  });
  return await res.json();
};

export const respondTeaching = async (payload) => {
  const res = await fetch(`${API_BASE}/teaching/respond`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(payload),
  });
  return await res.json();
};

export const getCurrentTeachingSession = async () => {
  const res = await fetch(`${API_BASE}/teaching/current`, { headers: getAuthHeaders() });
  return await res.json();
};

// 7. Quizzes & Exam Engine
export const getQuizzes = async () => {
  const res = await fetch(`${API_BASE}/quizzes`, { headers: getAuthHeaders() });
  return await res.json();
};

export const generateQuiz = async (params) => {
  const res = await fetch(`${API_BASE}/quizzes/generate`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(params),
  });
  return await res.json();
};

export const submitQuiz = async (quizId, answers) => {
  const res = await fetch(`${API_BASE}/quizzes/submit`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({ quizId, answers }),
  });
  return await res.json();
};

// 8. Flashcards
export const getFlashcards = async (subject = '') => {
  const query = subject ? `?subject=${encodeURIComponent(subject)}` : '';
  const res = await fetch(`${API_BASE}/flashcards${query}`, { headers: getAuthHeaders() });
  return await res.json();
};

export const generateFlashcards = async (params) => {
  const res = await fetch(`${API_BASE}/flashcards`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(params),
  });
  return await res.json();
};

export const reviewFlashcard = async (id, confidence) => {
  const res = await fetch(`${API_BASE}/flashcards/${id}/review`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify({ confidence }),
  });
  return await res.json();
};

// 9. Planner & Analytics
export const getPlanner = async () => {
  const res = await fetch(`${API_BASE}/planner/plan`, { headers: getAuthHeaders() });
  return await res.json();
};

export const generatePlan = async (params) => {
  const res = await fetch(`${API_BASE}/planner/plan/generate`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(params),
  });
  return await res.json();
};

export const toggleTask = async (taskId) => {
  const res = await fetch(`${API_BASE}/planner/tasks/${taskId}/toggle`, {
    method: 'PUT',
    headers: getAuthHeaders(),
  });
  return await res.json();
};

export const getAnalytics = async () => {
  const res = await fetch(`${API_BASE}/planner/analytics`, { headers: getAuthHeaders() });
  return await res.json();
};
