import axios from 'axios'
import { User } from '../types/user'

const API_BASE_URL = import.meta.env.VITE_API_URL || '/.netlify/functions'

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('auth_token')
      localStorage.removeItem('user_data')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export interface ProfileUpdateData {
  firstName?: string
  lastName?: string
  displayName?: string
  bio?: string
  avatar?: string
  location?: string
  teachingLevel?: string
  experience?: number
  institution?: string
  socialLinks?: {
    linkedin?: string
    twitter?: string
    website?: string
  }
  preferences?: {
    language?: string
    theme?: string
    notifications?: {
      email?: boolean
      push?: boolean
      lessonPlanReminders?: boolean
    }
  }
}

export interface ProfileSetupData {
  firstName: string
  lastName: string
  bio?: string
  avatar?: string
  teachingLevel?: string
  experience?: number
  institution?: string
}

class ProfileService {
  async getProfile(): Promise<User> {
    try {
      const response = await api.get('/profile')
      return response.data.user
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } }; message?: string }
      throw new Error(
        err.response?.data?.message || 
        err.message || 
        'Failed to load profile'
      )
    }
  }

  async updateProfile(profileData: ProfileUpdateData): Promise<User> {
    try {
      const response = await api.put('/profile', profileData)
      return response.data.user
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } }; message?: string }
      throw new Error(
        err.response?.data?.message || 
        err.message || 
        'Failed to update profile'
      )
    }
  }

  async uploadAvatar(file: File): Promise<{ avatar: string }> {
    try {
      const formData = new FormData()
      formData.append('avatar', file)

      const response = await api.post('/profile/avatar', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })
      
      return response.data
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } }; message?: string }
      throw new Error(
        err.response?.data?.message || 
        err.message || 
        'Failed to upload avatar'
      )
    }
  }

  async removeAvatar(): Promise<void> {
    try {
      await api.delete('/profile/avatar')
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } }; message?: string }
      throw new Error(
        err.response?.data?.message || 
        err.message || 
        'Failed to remove avatar'
      )
    }
  }

  async completeProfile(profileData: ProfileSetupData): Promise<User> {
    try {
      const response = await api.post('/profile/complete', profileData)
      return response.data.user
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } }; message?: string }
      throw new Error(
        err.response?.data?.message || 
        err.message || 
        'Failed to complete profile'
      )
    }
  }

  async updatePreferences(preferences: ProfileUpdateData['preferences']): Promise<User> {
    try {
      const response = await api.put('/profile/preferences', preferences)
      return response.data.user
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } }; message?: string }
      throw new Error(
        err.response?.data?.message || 
        err.message || 
        'Failed to update preferences'
      )
    }
  }

  needsProfileSetup(user: User): boolean {
    return !user?.firstName || !user?.lastName
  }

  getProfileCompletion(user: User): number {
    const fields = [
      user.firstName,
      user.lastName,
      user.bio,
      user.teachingLevel,
      user.experience,
      user.institution
    ]
    
    const filledFields = fields.filter(field => field && field.toString().trim() !== '').length
    return Math.round((filledFields.length / fields.length) * 100)
  }
}

export const profileService = new ProfileService()
export default profileService