import React from 'react'
import type { LucideIcon } from 'lucide-react'

interface FormSectionProps {
  title: string
  icon?: LucideIcon
  children: React.ReactNode
  className?: string
}

export const FormSection: React.FC<FormSectionProps> = ({ title, icon: Icon, children, className = '' }) => {
  return (
    <div className={`form-section ${className}`}>
      <div className="section-title flex items-center">
        {Icon && <Icon className="w-5 h-5 mr-2 text-blue-600" />}
        {title}
      </div>
      {children}
    </div>
  )
}

interface FormInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string
  error?: string
  required?: boolean
  helpText?: string
}

export const FormInput: React.FC<FormInputProps> = ({ 
  label, 
  error, 
  required, 
  helpText, 
  className = '', 
  ...props 
}) => {
  return (
    <div className="space-y-1">
      <label className="form-label">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      <input 
        className={`form-input ${error ? 'border-red-300 focus:border-red-500 focus:ring-red-500/20' : ''} ${className}`}
        {...props}
      />
      {helpText && (
        <p className="text-xs text-gray-500">{helpText}</p>
      )}
      {error && (
        <p className="text-xs text-red-600">{error}</p>
      )}
    </div>
  )
}

interface FormTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string
  error?: string
  required?: boolean
  helpText?: string
}

export const FormTextarea: React.FC<FormTextareaProps> = ({ 
  label, 
  error, 
  required, 
  helpText, 
  className = '', 
  ...props 
}) => {
  return (
    <div className="space-y-1">
      <label className="form-label">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      <textarea 
        className={`form-textarea ${error ? 'border-red-300 focus:border-red-500 focus:ring-red-500/20' : ''} ${className}`}
        {...props}
      />
      {helpText && (
        <p className="text-xs text-gray-500">{helpText}</p>
      )}
      {error && (
        <p className="text-xs text-red-600">{error}</p>
      )}
    </div>
  )
}

interface FormSelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string
  error?: string
  required?: boolean
  helpText?: string
  options: { value: string; label: string }[]
}

export const FormSelect: React.FC<FormSelectProps> = ({ 
  label, 
  error, 
  required, 
  helpText, 
  options,
  className = '', 
  ...props 
}) => {
  return (
    <div className="space-y-1">
      <label className="form-label">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      <select 
        className={`form-input ${error ? 'border-red-300 focus:border-red-500 focus:ring-red-500/20' : ''} ${className}`}
        {...props}
      >
        {options.map(option => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {helpText && (
        <p className="text-xs text-gray-500">{helpText}</p>
      )}
      {error && (
        <p className="text-xs text-red-600">{error}</p>
      )}
    </div>
  )
}

interface PreviewCardProps {
  title: string
  children: React.ReactNode
  className?: string
}

export const PreviewCard: React.FC<PreviewCardProps> = ({ title, children, className = '' }) => {
  return (
    <div className={`glass-card rounded-2xl p-6 ${className}`}>
      <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>
      {children}
    </div>
  )
}

interface LoadingButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean
  children: React.ReactNode
  variant?: 'primary' | 'secondary' | 'outline'
}

export const LoadingButton: React.FC<LoadingButtonProps> = ({ 
  loading = false, 
  children, 
  variant = 'primary',
  className = '', 
  disabled,
  ...props 
}) => {
  const getVariantClass = () => {
    switch (variant) {
      case 'primary':
        return 'btn-primary'
      case 'secondary':
        return 'btn-secondary'
      case 'outline':
        return 'btn-outline'
      default:
        return 'btn-primary'
    }
  }

  return (
    <button 
      className={`${getVariantClass()} ${className} flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed`}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
          <circle 
            className="opacity-25" 
            cx="12" 
            cy="12" 
            r="10" 
            stroke="currentColor" 
            strokeWidth="4"
          />
          <path 
            className="opacity-75" 
            fill="currentColor" 
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      )}
      <span>{children}</span>
    </button>
  )
}
