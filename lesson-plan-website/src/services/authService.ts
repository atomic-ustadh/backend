import axios from 'axios'
import { User } from '../types/user'

// Configure axios defaults
const API_BASE_URL = import.meta.env.VITE_API_URL || '/.netlify/functions'

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor to add auth token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Response interceptor to handle auth errors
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

export interface LoginCredentials {
  email: string
  password: string
}

export interface SignupCredentials {
  email: string
  password: string
  firstName: string
  lastName: string
  language: string
}

export interface AuthResponse {
  user: User
  token: string
  message?: string
}

export interface PasswordResetRequest {
  email: string
}

class AuthService {
  // Login user
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    try {
      const response = await api.post('/auth/login', credentials)
      const { user, token } = response.data
      
      // Store token and user data
      localStorage.setItem('auth_token', token)
      localStorage.setItem('user_data', JSON.stringify(user))
      
      return { user, token }
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } }; message?: string }
      throw new Error(
        err.response?.data?.message || 
        err.message || 
        'Login failed. Please try again.'
      )
    }
  }

  // Register new user
  async signup(credentials: SignupCredentials): Promise<AuthResponse> {
    try {
      const response = await api.post('/auth/register', credentials)
      const { user, token, message } = response.data
      
      // Store token and user data
      localStorage.setItem('auth_token', token)
      localStorage.setItem('user_data', JSON.stringify(user))
      
      return { user, token, message }
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } }; message?: string }
      throw new Error(
        err.response?.data?.message || 
        err.message || 
        'Registration failed. Please try again.'
      )
    }
  }

  // Logout user
  async logout(): Promise<void> {
    try {
      await api.post('/auth/logout')
    } catch (error) {
      // Continue with logout even if API call fails
      console.error('Logout error:', error)
    } finally {
      // Clear local storage
      localStorage.removeItem('auth_token')
      localStorage.removeItem('user_data')
    }
  }

  // Get current user
  async getCurrentUser(): Promise<User | null> {
    try {
      const response = await api.get('/auth/me')
      return response.data.user
    } catch (error) {
      // If token is invalid, clear local storage
      localStorage.removeItem('auth_token')
      localStorage.removeItem('user_data')
      return null
    }
  }

  // Forgot password
  async forgotPassword(email: string): Promise<{ message: string }> {
    try {
      const response = await api.post('/auth/forgot-password', { email })
      return response.data
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } }; message?: string }
      throw new Error(
        err.response?.data?.message || 
        err.message || 
        'Failed to send reset email. Please try again.'
      )
    }
  }

  // Reset password
  async resetPassword(token: string, newPassword: string): Promise<{ message: string }> {
    try {
      const response = await api.post('/auth/reset-password', { token, newPassword })
      return response.data
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } }; message?: string }
      throw new Error(
        err.response?.data?.message || 
        err.message || 
        'Failed to reset password. Please try again.'
      )
    }
  }

  // Check if user is authenticated
  isAuthenticated(): boolean {
    const token = localStorage.getItem('auth_token')
    return !!token
  }

  // Get stored user data
  getStoredUser(): User | null {
    const userData = localStorage.getItem('user_data')
    return userData ? JSON.parse(userData) : null
  }

  // Get auth token
  getToken(): string | null {
    return localStorage.getItem('auth_token')
  }

  // Update user data in localStorage
  updateUser(userData: Partial<User>): void {
    const currentUser = this.getStoredUser()
    if (currentUser) {
      const updatedUser = { ...currentUser, ...userData }
      localStorage.setItem('user_data', JSON.stringify(updatedUser))
    }
  }
}

export const authService = new AuthService()
export default authService