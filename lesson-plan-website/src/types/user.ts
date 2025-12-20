export interface User {
  id: string
  email: string
  name: string
  firstName?: string
  lastName?: string
  displayName?: string
  bio?: string
  avatar?: string
  location?: string
  language?: string
  timezone?: string
  teachingLevel?: string
  subjects?: string[]
  experience?: number
  institution?: string
  socialLinks?: {
    linkedin?: string
    twitter?: string
    website?: string
  }
  preferences?: {
    theme?: string
    language?: string
    notifications?: {
      email?: boolean
      push?: boolean
      lessonPlanReminders?: boolean
    }
  }
  createdAt?: Date
  updatedAt?: Date
  subscription?: {
    plan?: string
    expiresAt?: Date
  }
}