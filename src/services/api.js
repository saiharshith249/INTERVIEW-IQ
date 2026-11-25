const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8001/api/v1';

async function request(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {})
  };

  try {
    const response = await fetch(url, {
      ...options,
      headers
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.detail || `HTTP Error ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.warn(`[Interview IQ API] Connection warning on ${endpoint}:`, error.message);
    throw error;
  }
}

export const authApi = {
  login: (email, password) => request('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password })
  }),
  signup: (userData) => request('/auth/signup', {
    method: 'POST',
    body: JSON.stringify(userData)
  }),
  demoLogin: (role = 'candidate') => request('/auth/demo-login', {
    method: 'POST',
    body: JSON.stringify({ role })
  }),
  getMe: () => request('/auth/me'),
  updateProfile: (profileData) => request('/auth/profile', {
    method: 'PUT',
    body: JSON.stringify(profileData)
  })
};

export const interviewApi = {
  create: (settings) => request('/interviews/create', {
    method: 'POST',
    body: JSON.stringify(settings)
  }),
  getSession: (sessionId) => request(`/interviews/${sessionId}`),
  submitResponse: (sessionId, responseData) => request(`/interviews/${sessionId}/response`, {
    method: 'POST',
    body: JSON.stringify(responseData)
  }),
  complete: (sessionId) => request(`/interviews/${sessionId}/complete`, {
    method: 'POST'
  }),
  getHistory: () => request('/interviews/history/all'),
  requestFollowUp: (sessionId, data) => request(`/interviews/${sessionId}/follow-up`, {
    method: 'POST',
    body: JSON.stringify(data)
  }),
  generateQuestion: (data) => request('/interviews/generate-contextual-question', {
    method: 'POST',
    body: JSON.stringify(data)
  })
};

export const analysisApi = {
  analyzeNLP: (data) => request('/analysis/nlp', {
    method: 'POST',
    body: JSON.stringify(data)
  }),
  analyzeSpeech: (data) => request('/analysis/speech', {
    method: 'POST',
    body: JSON.stringify(data)
  }),
  analyzeVisual: (data) => request('/analysis/visual', {
    method: 'POST',
    body: JSON.stringify(data)
  }),
  uploadAudio: (audioBlob, transcript = '') => {
    const formData = new FormData();
    formData.append('audio_file', audioBlob, 'recorded_response.wav');
    if (transcript) formData.append('transcript', transcript);
    return fetch(`${API_BASE_URL}/analysis/audio`, {
      method: 'POST',
      body: formData
    }).then(res => res.json());
  }
};

export const resumeApi = {
  uploadDocument: (file) => {
    const formData = new FormData();
    formData.append('file', file);
    return fetch(`${API_BASE_URL}/resumes/upload`, {
      method: 'POST',
      body: formData
    }).then(res => {
      if (!res.ok) throw new Error(`HTTP Error ${res.status}`);
      return res.json();
    });
  },
  uploadText: (rawText) => {
    const formData = new FormData();
    formData.append('raw_text', rawText);
    return fetch(`${API_BASE_URL}/resumes/upload`, {
      method: 'POST',
      body: formData
    }).then(res => res.json());
  },
  confirmSkills: (skills) => request('/resumes/confirm-skills', {
    method: 'POST',
    body: JSON.stringify(skills)
  })
};

export const skillGapApi = {
  getGap: (targetRole = 'Full Stack Engineer') => 
    request(`/skills/gap-analysis?target_role=${encodeURIComponent(targetRole)}`)
};

export const careerApi = {
  getRecommendations: () => request('/careers/recommendations')
};

export const reportApi = {
  getReport: (sessionId) => request(`/reports/${sessionId}`)
};

export const adminApi = {
  getStats: () => request('/admin/stats'),
  getCandidates: () => request('/admin/candidates'),
  getQuestions: () => request('/admin/questions'),
  addQuestion: (questionData) => request('/admin/questions', {
    method: 'POST',
    body: JSON.stringify(questionData)
  }),
  getLogs: () => request('/admin/audit-logs')
};

export async function checkBackendHealth() {
  try {
    const res = await fetch('http://127.0.0.1:8001/health', { method: 'GET' });
    if (res.ok) {
      return await res.json();
    }
    return null;
  } catch {
    return null;
  }
}
