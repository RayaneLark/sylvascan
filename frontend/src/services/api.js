import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export const api = {
  async analyzeWebsite(url, region = 'world') {
    try {
      const response = await axios.post(`${API_URL}/api/analysis`, {
        url,
        region,
      });
      return response.data;
    } catch (error) {
      if (error.response) {
        throw new Error(error.response.data.message || 'Analysis failed');
      } else if (error.request) {
        throw new Error('Unable to reach the server. Please try again later.');
      } else {
        throw new Error('An unexpected error occurred');
      }
    }
  },

  async getHistory() {
    try {
      const response = await axios.get(`${API_URL}/api/analysis/history`);
      return response.data;
    } catch (error) {
      console.error('Failed to fetch history:', error);
      return [];
    }
  },
};