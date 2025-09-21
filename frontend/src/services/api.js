import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Create axios instance with default config
const api = axios.create({
  baseURL: API,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// API service methods
export const portfolioAPI = {
  // Get complete portfolio information
  getPortfolio: async () => {
    try {
      const response = await api.get('/portfolio');
      return response.data;
    } catch (error) {
      console.error('Error fetching portfolio data:', error);
      throw error;
    }
  },

  // Get technical skills
  getSkills: async () => {
    try {
      const response = await api.get('/skills');
      return response.data;
    } catch (error) {
      console.error('Error fetching skills data:', error);
      throw error;
    }
  },

  // Get professional experience
  getExperience: async () => {
    try {
      const response = await api.get('/experience');
      return response.data;
    } catch (error) {
      console.error('Error fetching experience data:', error);
      throw error;
    }
  },

  // Get case studies
  getCaseStudies: async () => {
    try {
      const response = await api.get('/case-studies');
      return response.data;
    } catch (error) {
      console.error('Error fetching case studies data:', error);
      throw error;
    }
  },

  // Get projects
  getProjects: async () => {
    try {
      const response = await api.get('/projects');
      return response.data;
    } catch (error) {
      console.error('Error fetching projects data:', error);
      throw error;
    }
  },

  // Submit contact form
  submitContactForm: async (formData) => {
    try {
      const response = await api.post('/contact', formData);
      return response.data;
    } catch (error) {
      console.error('Error submitting contact form:', error);
      throw error;
    }
  },

  // Get resume download info
  getResumeDownload: async () => {
    try {
      const response = await api.get('/resume/download');
      return response.data;
    } catch (error) {
      console.error('Error getting resume download info:', error);
      throw error;
    }
  }
};

export default portfolioAPI;