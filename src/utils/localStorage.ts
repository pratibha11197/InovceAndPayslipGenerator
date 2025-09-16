// Local storage utility for saving/loading company information

export interface SavedCompanyInfo {
  companyName: string
  companyAddress: string
  companyCity: string
  companyEmail: string
  companyPhone: string
  logo?: string
}

export interface SavedSenderInfo {
  senderName: string
  senderAddress: string
  senderCity: string
  senderEmail: string
  senderPhone: string
  logo?: string
}

const COMPANY_INFO_KEY = 'smart-generator-company-info'
const SENDER_INFO_KEY = 'smart-generator-sender-info'

export const saveCompanyInfo = (companyInfo: SavedCompanyInfo): void => {
  try {
    localStorage.setItem(COMPANY_INFO_KEY, JSON.stringify(companyInfo))
  } catch (error) {
    console.warn('Failed to save company info to localStorage:', error)
  }
}

export const loadCompanyInfo = (): SavedCompanyInfo | null => {
  try {
    const saved = localStorage.getItem(COMPANY_INFO_KEY)
    return saved ? JSON.parse(saved) : null
  } catch (error) {
    console.warn('Failed to load company info from localStorage:', error)
    return null
  }
}

export const saveSenderInfo = (senderInfo: SavedSenderInfo): void => {
  try {
    localStorage.setItem(SENDER_INFO_KEY, JSON.stringify(senderInfo))
  } catch (error) {
    console.warn('Failed to save sender info to localStorage:', error)
  }
}

export const loadSenderInfo = (): SavedSenderInfo | null => {
  try {
    const saved = localStorage.getItem(SENDER_INFO_KEY)
    return saved ? JSON.parse(saved) : null
  } catch (error) {
    console.warn('Failed to load sender info from localStorage:', error)
    return null
  }
}

export const clearCompanyInfo = (): void => {
  try {
    localStorage.removeItem(COMPANY_INFO_KEY)
  } catch (error) {
    console.warn('Failed to clear company info from localStorage:', error)
  }
}

export const clearSenderInfo = (): void => {
  try {
    localStorage.removeItem(SENDER_INFO_KEY)
  } catch (error) {
    console.warn('Failed to clear sender info from localStorage:', error)
  }
}
