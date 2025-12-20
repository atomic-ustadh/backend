import React, { useState, useEffect, ReactNode } from 'react'
import { AuthContext } from '../../contexts/AuthContext'
import { User } from '../../types/user'
import authService from '../../services/authService'
import profileService from '../../services/profileService'

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  // Check for existing session on mount
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        const storedUser = authService.getStoredUser()
        if (storedUser && authService.isAuthenticated()) {
          setUser(storedUser)
          // Optionally verify token with server
          const currentUser = await authService.getCurrentUser()
          if (currentUser) {
            setUser(currentUser)
          } else {
            // Token invalid, clear auth
            await authService.logout()
          }
        }
      } catch (error) {
        console.error('Auth initialization error:', error)
      } finally {
        setLoading(false)
      }
    }

    initializeAuth()
  }, [])

  const login = async (email: string, password: string): Promise<void> => {
    const { user: loggedInUser } = await authService.login({ email, password })
    setUser(loggedInUser)
  }

  const signup = async (userData: {
    email: string
    password: string
    firstName: string
    lastName: string
    language: string
  }): Promise<void> => {
    const { user: createdUser } = await authService.signup(userData)
    setUser(createdUser)
  }

  const logout = async (): Promise<void> => {
    try {
      await authService.logout()
      setUser(null)
    } catch (error) {
      console.error('Logout error:', error)
      setUser(null) // Ensure user state is cleared even if API call fails
    }
  }

  const updateUser = (userData: Partial<User>): void => {
    const updatedUser = user ? { ...user, ...userData } : null
    if (updatedUser) {
      setUser(updatedUser)
      // Update both auth service and local storage
      authService.updateUser(userData)
    }
  }

  const updateProfile = async (profileData: any): Promise<void> => {
    try {
      const updatedUser = await profileService.updateProfile(profileData)
      setUser(updatedUser)
      // Update local storage
      localStorage.setItem('user_data', JSON.stringify(updatedUser))
    } catch (error: unknown) {
      throw error
    }
  }

  const isAuthenticated = !!user && !loading

  const contextValue = {
    user,
    login,
    signup,
    logout,
    updateUser,
    updateProfile,
    isAuthenticated,
    loading
  }

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  )
}