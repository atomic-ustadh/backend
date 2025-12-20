import axios from 'axios';
import { LessonPlan, LessonPlanData } from '@/types/user';

// Configure axios defaults
const API_BASE_URL = import.meta.env.VITE_API_URL || '/.netlify/functions';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(config => {
  const token = localStorage.getItem('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  response => response,
  error => {
    if (error.response?.status === 401) {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user_data');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export interface LessonPlan {
  id: string;
  title: string;
  subject: string;
  gradeLevel: string;
  duration: number;
  objectives: string[];
  materials: string[];
  activities: any[];
  assessment: {
    type: string;
    description: string;
    rubric: string;
  };
  homework: string;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

class LessonPlanService {
  async createLessonPlan(lessonPlanData: LessonPlanData): Promise<LessonPlan> {
    try {
      const response = await api.post('/lesson-plans', lessonPlanData);
      return response.data.lessonPlan;
    } catch (error: unknown) {
      const err = error as {
        response?: { data?: { message?: string } };
        message?: string;
      };
      throw new Error(
        err.response?.data?.message ||
          err.message ||
          'Failed to create lesson plan'
      );
    }
  }

  async getLessonPlans(): Promise<LessonPlan[]> {
    try {
      const response = await api.get('/lesson-plans');
      return response.data.lessonPlans;
    } catch (error: unknown) {
      const err = error as {
        response?: { data?: { message?: string } };
        message?: string;
      };
      throw new Error(
        err.response?.data?.message ||
          err.message ||
          'Failed to load lesson plans'
      );
    }
  }

  async getLessonPlan(id: string): Promise<LessonPlan> {
    try {
      const response = await api.get(`/lesson-plans/${id}`);
      return response.data.lessonPlan;
    } catch (error: unknown) {
      const err = error as {
        response?: { data?: { message?: string } };
        message?: string;
      };
      throw new Error(
        err.response?.data?.message ||
          err.message ||
          'Failed to load lesson plan'
      );
    }
  }

  async updateLessonPlan(
    id: string,
    lessonPlanData: Partial<LessonPlanData>
  ): Promise<LessonPlan> {
    try {
      const response = await api.put(`/lesson-plans/${id}`, lessonPlanData);
      return response.data.lessonPlan;
    } catch (error: unknown) {
      const err = error as {
        response?: { data?: { message?: string } };
        message?: string;
      };
      throw new Error(
        err.response?.data?.message ||
          err.message ||
          'Failed to update lesson plan'
      );
    }
  }

  async deleteLessonPlan(id: string): Promise<void> {
    try {
      await api.delete(`/lesson-plans/${id}`);
    } catch (error: unknown) {
      const err = error as {
        response?: { data?: { message?: string } };
        message?: string;
      };
      throw new Error(
        err.response?.data?.message ||
          err.message ||
          'Failed to delete lesson plan'
      );
    }
  }

  async generatePDF(id: string): Promise<Blob> {
    try {
      const response = await api.get(`/lesson-plans/${id}/pdf`, {
        responseType: 'blob',
      });
      return response.data;
    } catch (error: unknown) {
      const err = error as {
        response?: { data?: { message?: string } };
        message?: string;
      };
      throw new Error(
        err.response?.data?.message || err.message || 'Failed to generate PDF'
      );
    }
  }

  // Search and filter lesson plans
  async searchLessonPlans(
    query: string,
    subject?: string,
    gradeLevel?: string
  ): Promise<LessonPlan[]> {
    try {
      const response = await api.get('/lesson-plans', {
        params: { query, subject, gradeLevel },
      });
      return response.data.lessonPlans;
    } catch (error: unknown) {
      const err = error as {
        response?: { data?: { message?: string } };
        message?: string;
      };
      throw new Error(
        err.response?.data?.message ||
          err.message ||
          'Failed to search lesson plans'
      );
    }
  }

  // Get lesson plan statistics
  async getLessonPlanStats(): Promise<{
    total: number;
    thisMonth: number;
  }> {
    try {
      const response = await api.get('/lesson-plans/stats');
      return response.data;
    } catch (error: unknown) {
      const err = error as {
        response?: { data?: { message?: string } };
        message?: string;
      };
      throw new Error(
        err.response?.data?.message ||
          err.message ||
          'Failed to load statistics'
      );
    }
  }
}

export const lessonPlanService = new LessonPlanService();
export default lessonPlanService;
