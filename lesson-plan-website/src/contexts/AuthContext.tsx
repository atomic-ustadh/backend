import { createContext } from 'react'
import { User } from '../types/user'

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<void>
  signup: (userData: {
    email: string
    password: string
    firstName: string
    lastName: string
    language: string
  }) => Promise<void>
  logout: () => Promise<void>
  updateUser: (userData: Partial<User>) => void
  updateProfile: (profileData: any) => Promise<void>
  isAuthenticated: boolean
  loading: boolean
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined)