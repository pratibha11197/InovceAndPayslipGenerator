import React, { useState, useEffect } from 'react'
import { Upload, Download, Eye, Building, User, Calendar, DollarSign, Save, RotateCcw, Trash2, AlertCircle, CheckCircle } from 'lucide-react'
import { saveCompanyInfo, loadCompanyInfo, clearCompanyInfo, type SavedCompanyInfo } from '../utils/localStorage'
import { validateEmail, validatePhone, formatPhone, type ValidationState } from '../utils/validation'
import { generatePayslipPDF } from '../utils/pdfGenerator'

export interface PayslipData {
  // Company Info
  companyName: string
  companyAddress: string
  companyCity: string
  companyEmail: string
  companyPhone: string
  
  // Employee Info
  employeeName: string
  employeeId: string
  employeeEmail: string
  department: string
  designation: string
  dateOfJoining: string
  
  // Payslip Details
  payPeriod: string
  payDate: string
  
  // Salary Components
  basicSalary: number
  hra: number
  travelAllowance: number
  medicalAllowance: number
  otherAllowances: number
  
  // Deductions
  pf: number
  esi: number
  tds: number
  otherDeductions: number
  
  // Logo
  logo?: string
}

const PayslipGenerator: React.FC = () => {
  const [payslipData, setPayslipData] = useState<PayslipData>({
    companyName: '',
    companyAddress: '',
    companyCity: '',
    companyEmail: '',
    companyPhone: '',
    employeeName: '',
    employeeId: '',
    employeeEmail: '',
    department: '',
    designation: '',
    dateOfJoining: '',
    payPeriod: new Date().toISOString().slice(0, 7), // YYYY-MM format
    payDate: new Date().toISOString().split('T')[0],
    basicSalary: 0,
    hra: 0,
    travelAllowance: 0,
    medicalAllowance: 0,
    otherAllowances: 0,
    pf: 0,
    esi: 0,
    tds: 0,
    otherDeductions: 0,
  })

  const [template, setTemplate] = useState<'modern' | 'classic'>('modern')
  const [validationState, setValidationState] = useState<ValidationState>({})
  const [isGenerating, setIsGenerating] = useState(false)

  // Load saved company info on component mount
  useEffect(() => {
    const savedCompanyInfo = loadCompanyInfo()
    if (savedCompanyInfo) {
      setPayslipData(prev => ({
        ...prev,
        companyName: savedCompanyInfo.companyName,
        companyAddress: savedCompanyInfo.companyAddress,
        companyCity: savedCompanyInfo.companyCity,
        companyEmail: savedCompanyInfo.companyEmail || '',
        companyPhone: savedCompanyInfo.companyPhone || '',
        logo: savedCompanyInfo.logo
      }))
    }
  }, [])

  const handleInputChange = (field: keyof PayslipData, value: string | number) => {
    setPayslipData(prev => ({ ...prev, [field]: value }))
    
    // Validate email and phone fields
    if (field === 'companyEmail' || field === 'employeeEmail') {
      const validation = validateEmail(value as string)
      setValidationState(prev => ({
        ...prev,
        [field]: validation
      }))
    } else if (field === 'companyPhone') {
      const validation = validatePhone(value as string)
      setValidationState(prev => ({
        ...prev,
        [field]: validation
      }))
    }
  }

  const handlePhoneChange = (field: 'companyPhone', value: string) => {
    // Format phone number as user types
    const formattedPhone = formatPhone(value)
    setPayslipData(prev => ({ ...prev, [field]: formattedPhone }))
    
    // Validate phone number
    const validation = validatePhone(value)
    setValidationState(prev => ({
      ...prev,
      [field]: validation
    }))
  }

  const handleLogoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setPayslipData(prev => ({ ...prev, logo: e.target?.result as string }))
      }
      reader.readAsDataURL(file)
    }
  }

  const calculateGrossEarnings = () => {
    return payslipData.basicSalary + payslipData.hra + payslipData.travelAllowance + 
           payslipData.medicalAllowance + payslipData.otherAllowances
  }

  const calculateTotalDeductions = () => {
    return payslipData.pf + payslipData.esi + payslipData.tds + payslipData.otherDeductions
  }

  const calculateNetPay = () => {
    return calculateGrossEarnings() - calculateTotalDeductions()
  }

  const handleSaveCompanyInfo = () => {
    const companyInfo: SavedCompanyInfo = {
      companyName: payslipData.companyName,
      companyAddress: payslipData.companyAddress,
      companyCity: payslipData.companyCity,
      companyEmail: payslipData.companyEmail,
      companyPhone: payslipData.companyPhone,
      logo: payslipData.logo
    }
    saveCompanyInfo(companyInfo)
  }

  const handleLoadCompanyInfo = () => {
    const savedCompanyInfo = loadCompanyInfo()
    if (savedCompanyInfo) {
      setPayslipData(prev => ({
        ...prev,
        companyName: savedCompanyInfo.companyName,
        companyAddress: savedCompanyInfo.companyAddress,
        companyCity: savedCompanyInfo.companyCity,
        companyEmail: savedCompanyInfo.companyEmail || '',
        companyPhone: savedCompanyInfo.companyPhone || '',
        logo: savedCompanyInfo.logo
      }))
    }
  }

  const handleClearCompanyInfo = () => {
    clearCompanyInfo()
    setPayslipData(prev => ({
      ...prev,
      companyName: '',
      companyAddress: '',
      companyCity: '',
      companyEmail: '',
      companyPhone: '',
      logo: undefined
    }))
  }

  const isFormValid = () => {
    // Check required fields
    const requiredFieldsValid = 
      payslipData.companyName.trim() &&
      payslipData.companyEmail.trim() &&
      payslipData.employeeName.trim() &&
      payslipData.employeeId.trim() &&
      payslipData.employeeEmail.trim() &&
      payslipData.payPeriod.trim() &&
      payslipData.payDate.trim() &&
      payslipData.basicSalary > 0

    // Check required email validations (must be valid)
    const companyEmailValid = !validationState.companyEmail || validationState.companyEmail.isValid
    const employeeEmailValid = !validationState.employeeEmail || validationState.employeeEmail.isValid

    // Check phone validation (must be valid if provided)
    const phoneValidationValid = !payslipData.companyPhone.trim() || 
      (!validationState.companyPhone || validationState.companyPhone.isValid)

    return requiredFieldsValid && companyEmailValid && employeeEmailValid && phoneValidationValid
  }

  const handleGeneratePDF = async () => {
    console.log('Generate PDF clicked, form valid:', isFormValid())
    if (!isFormValid()) return
    
    setIsGenerating(true)
    try {
      await generatePayslipPDF(payslipData, template)
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <div className="grid lg:grid-cols-5 gap-8">
      {/* Form Section */}
      <div className="lg:col-span-3 space-y-8">
        
        {/* Template Selection & Logo */}
        <div className="form-section">
          <div className="section-title flex items-center">
            <Building className="w-5 h-5 mr-2 text-blue-600" />
            Company Information
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="form-label">Choose Template</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setTemplate('modern')}
                  className={`relative p-4 rounded-xl border-2 transition-all duration-200 ${
                    template === 'modern' 
                      ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-200'
                      : 'border-gray-200 hover:border-gray-300 bg-white'
                  }`}
                >
                  <div className="text-center">
                    <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-blue-600 rounded-lg mx-auto mb-2"></div>
                    <p className="text-sm font-medium">Modern</p>
                    <p className="text-xs text-gray-500">Clean & Minimal</p>
                  </div>
                  {template === 'modern' && (
                    <div className="absolute top-2 right-2 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setTemplate('classic')}
                  className={`relative p-4 rounded-xl border-2 transition-all duration-200 ${
                    template === 'classic' 
                      ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-200'
                      : 'border-gray-200 hover:border-gray-300 bg-white'
                  }`}
                >
                  <div className="text-center">
                    <div className="w-8 h-8 bg-gradient-to-br from-gray-600 to-gray-800 rounded-lg mx-auto mb-2"></div>
                    <p className="text-sm font-medium">Classic</p>
                    <p className="text-xs text-gray-500">Traditional</p>
                  </div>
                  {template === 'classic' && (
                    <div className="absolute top-2 right-2 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  )}
                </button>
              </div>
            </div>

            <div>
              <label className="form-label">Company Logo</label>
              <div className="flex items-center space-x-4">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleLogoUpload}
                  className="hidden"
                  id="payslip-logo-upload"
                />
                <label
                  htmlFor="payslip-logo-upload"
                  className="btn-outline cursor-pointer flex items-center"
                >
                  <Upload className="w-4 h-4 mr-2" />
                  Upload Logo
                </label>
                {payslipData.logo && (
                  <div className="relative">
                    <img
                      src={payslipData.logo}
                      alt="Company Logo"
                      className="h-16 w-16 object-contain border-2 border-gray-200 rounded-xl p-2 bg-white"
                    />
                    <div className="absolute -top-2 -right-2 w-5 h-5 bg-blue-500 rounded-full border-2 border-white flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-4 mt-6">
            <div>
              <label className="form-label">Company Name <span className="text-red-500">*</span></label>
              <input
                type="text"
                value={payslipData.companyName}
                onChange={(e) => handleInputChange('companyName', e.target.value)}
                className="form-input"
                placeholder="Your company name"
                required
              />
            </div>
            <div>
              <label className="form-label flex items-center">
                Company Email <span className="text-red-500">*</span>
                {validationState.companyEmail && (
                  <span className="ml-2">
                    {validationState.companyEmail.isValid ? (
                      <CheckCircle className="w-4 h-4 text-green-500" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-red-500" />
                    )}
                  </span>
                )}
              </label>
              <input
                type="email"
                value={payslipData.companyEmail}
                onChange={(e) => handleInputChange('companyEmail', e.target.value)}
                className={`form-input ${
                  validationState.companyEmail 
                    ? validationState.companyEmail.isValid 
                      ? 'border-green-300 focus:border-green-500 focus:ring-green-200' 
                      : 'border-red-300 focus:border-red-500 focus:ring-red-200'
                    : ''
                }`}
                placeholder="company@example.com"
                required
              />
              {validationState.companyEmail && !validationState.companyEmail.isValid && (
                <p className="mt-1 text-xs text-red-600 flex items-center">
                  <AlertCircle className="w-3 h-3 mr-1" />
                  {validationState.companyEmail.message}
                </p>
              )}
            </div>
            <div>
              <label className="form-label">Company Address</label>
              <input
                type="text"
                value={payslipData.companyAddress}
                onChange={(e) => handleInputChange('companyAddress', e.target.value)}
                className="form-input"
                placeholder="Company address"
              />
            </div>
            <div>
              <label className="form-label flex items-center">
                Company Phone
                {validationState.companyPhone && (
                  <span className="ml-2">
                    {validationState.companyPhone.isValid ? (
                      <CheckCircle className="w-4 h-4 text-green-500" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-red-500" />
                    )}
                  </span>
                )}
              </label>
              <input
                type="tel"
                value={payslipData.companyPhone}
                onChange={(e) => handlePhoneChange('companyPhone', e.target.value)}
                className={`form-input ${
                  validationState.companyPhone 
                    ? validationState.companyPhone.isValid 
                      ? 'border-green-300 focus:border-green-500 focus:ring-green-200' 
                      : 'border-red-300 focus:border-red-500 focus:ring-red-200'
                    : ''
                }`}
                placeholder="+1 (555) 123-4567"
              />
              {validationState.companyPhone && !validationState.companyPhone.isValid && (
                <p className="mt-1 text-xs text-red-600 flex items-center">
                  <AlertCircle className="w-3 h-3 mr-1" />
                  {validationState.companyPhone.message}
                </p>
              )}
            </div>
            <div className="md:col-span-2">
              <label className="form-label">City, State, ZIP Code</label>
              <input
                type="text"
                value={payslipData.companyCity}
                onChange={(e) => handleInputChange('companyCity', e.target.value)}
                className="form-input"
                placeholder="City, State 12345"
              />
            </div>
          </div>
          
          {/* Save/Load Company Info Controls */}
          <div className="flex flex-wrap gap-3 mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-blue-900 mb-1">Company Information</p>
              <p className="text-xs text-blue-600">Save your company details to avoid re-entering them every time</p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleSaveCompanyInfo}
                className="btn-outline text-xs px-3 py-2 flex items-center bg-white border-blue-300 text-blue-600 hover:bg-blue-50"
                disabled={!payslipData.companyName}
                title="Save current company information"
              >
                <Save className="w-3 h-3 mr-1" />
                Save
              </button>
              <button
                type="button"
                onClick={handleLoadCompanyInfo}
                className="btn-outline text-xs px-3 py-2 flex items-center bg-white border-blue-300 text-blue-600 hover:bg-blue-50"
                title="Load saved company information"
              >
                <RotateCcw className="w-3 h-3 mr-1" />
                Load
              </button>
              <button
                type="button"
                onClick={handleClearCompanyInfo}
                className="btn-outline text-xs px-3 py-2 flex items-center bg-white border-red-300 text-red-600 hover:bg-red-50"
                title="Clear saved company information"
              >
                <Trash2 className="w-3 h-3 mr-1" />
                Clear
              </button>
            </div>
          </div>
        </div>

        {/* Employee Information */}
        <div className="form-section">
          <div className="section-title flex items-center">
            <User className="w-5 h-5 mr-2 text-blue-600" />
            Employee Information
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="form-label">Employee Name <span className="text-red-500">*</span></label>
              <input
                type="text"
                value={payslipData.employeeName}
                onChange={(e) => handleInputChange('employeeName', e.target.value)}
                className="form-input"
                placeholder="Full employee name"
                required
              />
            </div>
            <div>
              <label className="form-label">Employee ID <span className="text-red-500">*</span></label>
              <input
                type="text"
                value={payslipData.employeeId}
                onChange={(e) => handleInputChange('employeeId', e.target.value)}
                className="form-input"
                placeholder="EMP001"
                required
              />
            </div>
            <div>
              <label className="form-label flex items-center">
                Employee Email <span className="text-red-500">*</span>
                {validationState.employeeEmail && (
                  <span className="ml-2">
                    {validationState.employeeEmail.isValid ? (
                      <CheckCircle className="w-4 h-4 text-green-500" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-red-500" />
                    )}
                  </span>
                )}
              </label>
              <input
                type="email"
                value={payslipData.employeeEmail}
                onChange={(e) => handleInputChange('employeeEmail', e.target.value)}
                className={`form-input ${
                  validationState.employeeEmail 
                    ? validationState.employeeEmail.isValid 
                      ? 'border-green-300 focus:border-green-500 focus:ring-green-200' 
                      : 'border-red-300 focus:border-red-500 focus:ring-red-200'
                    : ''
                }`}
                placeholder="employee@example.com"
              />
              {validationState.employeeEmail && !validationState.employeeEmail.isValid && (
                <p className="mt-1 text-xs text-red-600 flex items-center">
                  <AlertCircle className="w-3 h-3 mr-1" />
                  {validationState.employeeEmail.message}
                </p>
              )}
            </div>
            <div>
              <label className="form-label">Department</label>
              <input
                type="text"
                value={payslipData.department}
                onChange={(e) => handleInputChange('department', e.target.value)}
                className="form-input"
                placeholder="IT, HR, Finance, etc."
              />
            </div>
            <div>
              <label className="form-label">Designation</label>
              <input
                type="text"
                value={payslipData.designation}
                onChange={(e) => handleInputChange('designation', e.target.value)}
                className="form-input"
                placeholder="Software Developer, Manager, etc."
              />
            </div>
            <div>
              <label className="form-label">Date of Joining</label>
              <input
                type="date"
                value={payslipData.dateOfJoining}
                onChange={(e) => handleInputChange('dateOfJoining', e.target.value)}
                className="form-input"
              />
            </div>
          </div>
        </div>

        {/* Payslip Details */}
        <div className="form-section">
          <div className="section-title flex items-center">
            <Calendar className="w-5 h-5 mr-2 text-blue-600" />
            Payslip Details
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="form-label">Pay Period <span className="text-red-500">*</span></label>
              <input
                type="month"
                value={payslipData.payPeriod}
                onChange={(e) => handleInputChange('payPeriod', e.target.value)}
                className="form-input"
                required
              />
            </div>
            <div>
              <label className="form-label">Pay Date <span className="text-red-500">*</span></label>
              <input
                type="date"
                value={payslipData.payDate}
                onChange={(e) => handleInputChange('payDate', e.target.value)}
                className="form-input"
                required
              />
            </div>
          </div>
        </div>

        {/* Earnings */}
        <div className="form-section">
          <div className="section-title flex items-center">
            <DollarSign className="w-5 h-5 mr-2 text-blue-600" />
            Earnings
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="form-label">Basic Salary <span className="text-red-500">*</span></label>
              <input
                type="number"
                value={payslipData.basicSalary}
                onChange={(e) => handleInputChange('basicSalary', parseFloat(e.target.value) || 0)}
                className="form-input"
                min="0"
                step="0.01"
                placeholder="0.00"
              />
            </div>
            <div>
              <label className="form-label">HRA (House Rent Allowance)</label>
              <input
                type="number"
                value={payslipData.hra}
                onChange={(e) => handleInputChange('hra', parseFloat(e.target.value) || 0)}
                className="form-input"
                min="0"
                step="0.01"
                placeholder="0.00"
              />
            </div>
            <div>
              <label className="form-label">Travel Allowance</label>
              <input
                type="number"
                value={payslipData.travelAllowance}
                onChange={(e) => handleInputChange('travelAllowance', parseFloat(e.target.value) || 0)}
                className="form-input"
                min="0"
                step="0.01"
                placeholder="0.00"
              />
            </div>
            <div>
              <label className="form-label">Medical Allowance</label>
              <input
                type="number"
                value={payslipData.medicalAllowance}
                onChange={(e) => handleInputChange('medicalAllowance', parseFloat(e.target.value) || 0)}
                className="form-input"
                min="0"
                step="0.01"
                placeholder="0.00"
              />
            </div>
            <div className="md:col-span-2">
              <label className="form-label">Other Allowances</label>
              <input
                type="number"
                value={payslipData.otherAllowances}
                onChange={(e) => handleInputChange('otherAllowances', parseFloat(e.target.value) || 0)}
                className="form-input"
                min="0"
                step="0.01"
                placeholder="0.00"
              />
            </div>
          </div>
        </div>

        {/* Deductions */}
        <div className="form-section">
          <div className="section-title">Deductions</div>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="form-label">Provident Fund (PF)</label>
              <input
                type="number"
                value={payslipData.pf}
                onChange={(e) => handleInputChange('pf', parseFloat(e.target.value) || 0)}
                className="form-input"
                min="0"
                step="0.01"
                placeholder="0.00"
              />
            </div>
            <div>
              <label className="form-label">ESI (Employee State Insurance)</label>
              <input
                type="number"
                value={payslipData.esi}
                onChange={(e) => handleInputChange('esi', parseFloat(e.target.value) || 0)}
                className="form-input"
                min="0"
                step="0.01"
                placeholder="0.00"
              />
            </div>
            <div>
              <label className="form-label">TDS (Tax Deducted at Source)</label>
              <input
                type="number"
                value={payslipData.tds}
                onChange={(e) => handleInputChange('tds', parseFloat(e.target.value) || 0)}
                className="form-input"
                min="0"
                step="0.01"
                placeholder="0.00"
              />
            </div>
            <div>
              <label className="form-label">Other Deductions</label>
              <input
                type="number"
                value={payslipData.otherDeductions}
                onChange={(e) => handleInputChange('otherDeductions', parseFloat(e.target.value) || 0)}
                className="form-input"
                min="0"
                step="0.01"
                placeholder="0.00"
              />
            </div>
          </div>
        </div>

        {/* Generate Button */}
        <div className="sticky bottom-4 z-10">
          <button
            onClick={handleGeneratePDF}
            disabled={isGenerating || !isFormValid()}
            className="btn-primary w-full flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isGenerating ? (
              <>
                <svg className="animate-spin h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 714 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Generating PDF...
              </>
            ) : (
              <>
                <Download className="w-5 h-5 mr-2" />
                Generate PDF Payslip
              </>
            )}
          </button>
        </div>
      </div>

      {/* Preview Section */}
      <div className="lg:col-span-2 space-y-6">
        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center">
              <Eye className="w-5 h-5 mr-2" />
              Live Preview
            </h3>
            <div className="flex items-center space-x-2">
              <span className="text-xs text-gray-500">Template:</span>
              <span className={`text-xs px-2 py-1 rounded-full ${template === 'modern' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}>
                {template.charAt(0).toUpperCase() + template.slice(1)}
              </span>
            </div>
          </div>
          
          {/* Payslip Preview */}
          <div className="relative bg-white rounded-xl border shadow-sm overflow-hidden transform scale-90 origin-top-left transition-all duration-300" style={{ width: '111.11%' }}>
            {/* Preview Badge */}
            <div className="absolute top-4 right-4 z-10">
              <span className="bg-blue-500 text-white text-xs px-2 py-1 rounded-full shadow-sm">
                Preview
              </span>
            </div>
            
            <div className="p-8 space-y-6">
              {/* Header */}
              <div className="text-center border-b pb-6">
                {payslipData.logo ? (
                  <img src={payslipData.logo} alt="Company Logo" className="h-16 mx-auto mb-4 object-contain" />
                ) : (
                  <div className="h-16 w-32 bg-gray-200 rounded mx-auto mb-4 flex items-center justify-center">
                    <span className="text-xs text-gray-500">Company Logo</span>
                  </div>
                )}
                <h1 className="text-2xl font-bold text-gray-900 mb-2">
                  {payslipData.companyName || 'Company Name'}
                </h1>
                {payslipData.companyAddress && (
                  <p className="text-sm text-gray-600">{payslipData.companyAddress}</p>
                )}
                {payslipData.companyCity && (
                  <p className="text-sm text-gray-600">{payslipData.companyCity}</p>
                )}
                {payslipData.companyEmail && (
                  <p className="text-sm text-gray-600">{payslipData.companyEmail}</p>
                )}
                {payslipData.companyPhone && (
                  <p className="text-sm text-gray-600">{payslipData.companyPhone}</p>
                )}
                <h2 className={`text-xl font-semibold mt-4 ${template === 'modern' ? 'text-blue-600' : 'text-gray-800'}`}>
                  PAYSLIP
                </h2>
              </div>

              {/* Payslip Details */}
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <h3 className="font-semibold text-gray-900 border-b pb-1">Employee Details</h3>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Employee Name:</span>
                      <span className="font-medium">{payslipData.employeeName || 'Employee Name'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Employee ID:</span>
                      <span className="font-medium">{payslipData.employeeId || 'EMP001'}</span>
                    </div>
                    {payslipData.employeeEmail && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Email:</span>
                        <span className="font-medium">{payslipData.employeeEmail}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-gray-600">Department:</span>
                      <span className="font-medium">{payslipData.department || 'Department'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Designation:</span>
                      <span className="font-medium">{payslipData.designation || 'Designation'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Date of Joining:</span>
                      <span className="font-medium">{payslipData.dateOfJoining || 'Not set'}</span>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <h3 className="font-semibold text-gray-900 border-b pb-1">Payslip Details</h3>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Pay Period:</span>
                      <span className="font-medium">{payslipData.payPeriod || new Date().toISOString().slice(0, 7)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Pay Date:</span>
                      <span className="font-medium">{payslipData.payDate || new Date().toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Salary Breakdown */}
              <div className="grid grid-cols-2 gap-6">
                {/* Earnings */}
                <div className="space-y-3">
                  <h3 className={`font-semibold text-gray-900 px-3 py-2 rounded ${template === 'modern' ? 'bg-blue-50' : 'bg-gray-50'}`}>
                    Earnings
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Basic Salary:</span>
                      <span className="font-medium">${payslipData.basicSalary.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>HRA:</span>
                      <span className="font-medium">${payslipData.hra.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Travel Allowance:</span>
                      <span className="font-medium">${payslipData.travelAllowance.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Medical Allowance:</span>
                      <span className="font-medium">${payslipData.medicalAllowance.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Other Allowances:</span>
                      <span className="font-medium">${payslipData.otherAllowances.toFixed(2)}</span>
                    </div>
                    <div className={`flex justify-between font-semibold border-t pt-2 ${template === 'modern' ? 'text-blue-600' : 'text-gray-900'}`}>
                      <span>Gross Earnings:</span>
                      <span>${calculateGrossEarnings().toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                {/* Deductions */}
                <div className="space-y-3">
                  <h3 className="font-semibold text-gray-900 bg-red-50 px-3 py-2 rounded">
                    Deductions
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Provident Fund:</span>
                      <span className="font-medium">${payslipData.pf.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>ESI:</span>
                      <span className="font-medium">${payslipData.esi.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>TDS:</span>
                      <span className="font-medium">${payslipData.tds.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Other Deductions:</span>
                      <span className="font-medium">${payslipData.otherDeductions.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between font-semibold border-t pt-2 text-red-600">
                      <span>Total Deductions:</span>
                      <span>${calculateTotalDeductions().toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Net Pay */}
              <div className="border-t pt-4">
                <div className={`p-4 rounded-lg border ${template === 'modern' ? 'bg-gradient-to-r from-blue-50 to-blue-100 border-blue-200' : 'bg-gray-50 border-gray-200'}`}>
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-gray-900">Net Pay:</span>
                    <span className={`text-2xl font-bold ${template === 'modern' ? 'text-blue-600' : 'text-gray-900'}`}>
                      ${calculateNetPay().toFixed(2)}
                    </span>
                  </div>
                  <p className="text-xs text-gray-600 mt-2">
                    Net pay after all deductions
                  </p>
                </div>
              </div>

              {/* Footer */}
              <div className="border-t pt-4 text-center">
                <p className="text-xs text-gray-500">
                  This is a computer generated payslip and does not require signature.
                </p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Summary Card - Only show when employee name is filled */}
        {payslipData.employeeName && (
          <div className="glass-card rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Salary Summary</h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <p className="text-sm text-gray-600">Gross Earnings</p>
                <p className="text-lg font-bold text-blue-600">${calculateGrossEarnings().toFixed(2)}</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-gray-600">Total Deductions</p>
                <p className="text-lg font-bold text-red-600">${calculateTotalDeductions().toFixed(2)}</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-gray-600">Net Pay</p>
                <p className="text-xl font-bold text-blue-600">${calculateNetPay().toFixed(2)}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default PayslipGenerator
