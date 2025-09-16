// Validation utilities for form fields

export const validateEmail = (email: string): { isValid: boolean; message?: string } => {
  if (!email) return { isValid: true } // Empty is valid (optional field)
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    return { 
      isValid: false, 
      message: 'Please enter a valid email address (e.g., user@example.com)' 
    }
  }
  
  return { isValid: true }
}

export const validatePhone = (phone: string): { isValid: boolean; message?: string } => {
  if (!phone) return { isValid: true } // Empty is valid (optional field)
  
  // Remove all non-digit characters for validation
  const cleanPhone = phone.replace(/\D/g, '')
  
  // Check if it has 10-15 digits (international format)
  if (cleanPhone.length < 10 || cleanPhone.length > 15) {
    return { 
      isValid: false, 
      message: 'Phone number must be 10-15 digits long' 
    }
  }
  
  return { isValid: true }
}

export const formatPhone = (phone: string): string => {
  // Remove all non-digit characters
  const cleanPhone = phone.replace(/\D/g, '')
  
  // Format as (XXX) XXX-XXXX for US numbers
  if (cleanPhone.length === 10) {
    return cleanPhone.replace(/(\d{3})(\d{3})(\d{4})/, '($1) $2-$3')
  }
  
  // For international numbers, just add spaces every 3 digits
  if (cleanPhone.length > 10) {
    return cleanPhone.replace(/(\d{3})(?=\d)/g, '$1 ')
  }
  
  return phone
}

export interface ValidationState {
  [key: string]: {
    isValid: boolean
    message?: string
  }
}
