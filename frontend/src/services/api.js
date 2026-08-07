/**
 * API Service Client for FastAPI Backend.
 * Uses direct URL (http://localhost:8000) to avoid any proxy issues.
 */

import axios from 'axios';

// Default direct backend URL — no proxy dependency
const DEFAULT_BASE_URL = 'http://localhost:8000/api/v1';

export const getApiBaseUrl = () => {
  return localStorage.getItem('asl_backend_url') || DEFAULT_BASE_URL;
};

export const createApiClient = () => {
  const baseURL = getApiBaseUrl();
  console.log(`[API] Creating client with baseURL: ${baseURL}`);

  const client = axios.create({
    baseURL,
    timeout: 15000, // 15s timeout (model loading can be slow first call)
    headers: {
      Accept: 'application/json',
    },
  });

  // Request interceptor — log every outgoing request
  client.interceptors.request.use(
    (config) => {
      console.log(`[API] → ${config.method?.toUpperCase()} ${config.baseURL}${config.url}`);
      return config;
    },
    (error) => {
      console.error('[API] Request setup error:', error);
      return Promise.reject(error);
    }
  );

  // Response interceptor — log every response or error
  client.interceptors.response.use(
    (response) => {
      console.log(`[API] ← ${response.status} ${response.config.url}`, response.data);
      return response.data;
    },
    (error) => {
      const status = error.response?.status;
      const detail = error.response?.data?.detail || error.response?.data?.message || error.message || 'Unknown error';
      console.error(`[API] ✗ ${status || 'NETWORK'} ${error.config?.url || ''} — ${detail}`, error);
      return Promise.reject(new Error(detail));
    }
  );

  return client;
};

export const apiService = {
  /**
   * Health check endpoint call.
   */
  async checkHealth() {
    const client = createApiClient();
    return await client.get('/health');
  },

  /**
   * Model Metadata info endpoint call.
   */
  async getModelInfo() {
    const client = createApiClient();
    return await client.get('/model/info');
  },

  /**
   * Single image prediction endpoint call.
   */
  async predictSingleImage(file) {
    const client = createApiClient();
    const formData = new FormData();
    formData.append('file', file);
    console.log(`[API] Uploading image: ${file.name} (${file.size} bytes)`);
    return await client.post('/predict', formData, {
      timeout: 30000, // 30s for image upload
    });
  },

  /**
   * Batch image prediction endpoint call.
   */
  async predictBatchImages(files) {
    const client = createApiClient();
    const formData = new FormData();
    files.forEach((file) => formData.append('files', file));
    return await client.post('/predict/batch', formData, {
      timeout: 60000,
    });
  },

  /**
   * Realtime camera frame prediction endpoint call.
   */
  async predictFrame(imageBase64, resetHistory = false) {
    const client = createApiClient();
    return await client.post('/predict/frame', {
      image_base64: imageBase64,
      reset_history: resetHistory,
    });
  },

  /**
   * Fetch backend analytics summary.
   */
  async getAnalyticsSummary() {
    const client = createApiClient();
    return await client.get('/analytics/summary');
  },
};

export default apiService;
