import jsPDF from 'jspdf'
import type { InvoiceData } from '../components/InvoiceGenerator'
import type { PayslipData } from '../components/PayslipGenerator'

// Modern Invoice Template
export const generateModernInvoicePDF = (data: InvoiceData) => {
  const doc = new jsPDF()
  const pageWidth = doc.internal.pageSize.width

  
  // Colors
  const primaryColor = [59, 130, 246] // Blue
  const textColor = [55, 65, 81] // Gray-700
  const lightGray = [243, 244, 246] // Gray-100
  
  let yPosition = 20
  
  // Header with logo and company info
  if (data.logo) {
    try {
      doc.addImage(data.logo, 'JPEG', 20, yPosition, 30, 20)
    } catch (e) {
      console.warn('Could not add logo to PDF')
    }
  }
  
  // Company Name
  doc.setFontSize(24)
  doc.setFont('helvetica', 'bold')
  doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2])
  doc.text(data.senderName || 'Your Company', data.logo ? 60 : 20, yPosition + 15)
  
  // Invoice title
  doc.setFontSize(32)
  doc.setTextColor(textColor[0], textColor[1], textColor[2])
  doc.text('INVOICE', pageWidth - 20, yPosition + 15, { align: 'right' })
  
  yPosition += 35
  
  // Sender and Client Info
  doc.setFontSize(10)
  doc.setFont('helvetica', 'normal')
  
  // Sender Info
  const senderLines = [
    data.senderAddress,
    data.senderCity,
    data.senderEmail,
    data.senderPhone
  ].filter(Boolean)
  
  senderLines.forEach((line, index) => {
    doc.text(line, 20, yPosition + (index * 5))
  })
  
  // Client Info
  doc.setFont('helvetica', 'bold')
  doc.text('Bill To:', pageWidth - 80, yPosition)
  doc.setFont('helvetica', 'normal')
  
  const clientLines = [
    data.clientName,
    data.clientAddress,
    data.clientCity,
    data.clientEmail
  ].filter(Boolean)
  
  clientLines.forEach((line, index) => {
    doc.text(line, pageWidth - 80, yPosition + 10 + (index * 5))
  })
  
  yPosition += Math.max(senderLines.length, clientLines.length + 2) * 5 + 20
  
  // Invoice Details
  doc.setFont('helvetica', 'bold')
  doc.text(`Invoice #: ${data.invoiceNumber}`, 20, yPosition)
  doc.text(`Date: ${new Date(data.invoiceDate).toLocaleDateString()}`, 20, yPosition + 8)
  doc.text(`Due Date: ${new Date(data.dueDate).toLocaleDateString()}`, 20, yPosition + 16)
  
  yPosition += 35
  
  // Items Table Header
  doc.setFillColor(lightGray[0], lightGray[1], lightGray[2])
  doc.rect(20, yPosition - 5, pageWidth - 40, 12, 'F')
  
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(10)
  doc.text('Description', 25, yPosition + 2)
  doc.text('Qty', pageWidth - 80, yPosition + 2)
  doc.text('Rate', pageWidth - 60, yPosition + 2)
  doc.text('Amount', pageWidth - 25, yPosition + 2, { align: 'right' })
  
  yPosition += 15
  
  // Items
  doc.setFont('helvetica', 'normal')
  let subtotal = 0
  
  data.items.forEach((item) => {
    const amount = item.quantity * item.rate
    subtotal += amount
    
    doc.text(item.description, 25, yPosition)
    doc.text(item.quantity.toString(), pageWidth - 80, yPosition)
    doc.text(`$${item.rate.toFixed(2)}`, pageWidth - 60, yPosition)
    doc.text(`$${amount.toFixed(2)}`, pageWidth - 25, yPosition, { align: 'right' })
    
    yPosition += 8
  })
  
  yPosition += 10
  
  // Totals
  const tax = (subtotal * data.taxRate) / 100
  const total = subtotal + tax
  
  doc.setFont('helvetica', 'normal')
  doc.text('Subtotal:', pageWidth - 60, yPosition)
  doc.text(`$${subtotal.toFixed(2)}`, pageWidth - 25, yPosition, { align: 'right' })
  
  yPosition += 8
  doc.text(`Tax (${data.taxRate}%):`, pageWidth - 60, yPosition)
  doc.text(`$${tax.toFixed(2)}`, pageWidth - 25, yPosition, { align: 'right' })
  
  yPosition += 10
  doc.setFont('helvetica', 'bold')
  doc.setFillColor(primaryColor[0], primaryColor[1], primaryColor[2])
  doc.rect(pageWidth - 65, yPosition - 5, 45, 12, 'F')
  doc.setTextColor(255, 255, 255)
  doc.text('Total:', pageWidth - 60, yPosition + 2)
  doc.text(`$${total.toFixed(2)}`, pageWidth - 25, yPosition + 2, { align: 'right' })
  
  // Notes
  if (data.notes) {
    yPosition += 30
    doc.setTextColor(textColor[0], textColor[1], textColor[2])
    doc.setFont('helvetica', 'bold')
    doc.text('Notes:', 20, yPosition)
    doc.setFont('helvetica', 'normal')
    yPosition += 8
    const splitNotes = doc.splitTextToSize(data.notes, pageWidth - 40)
    doc.text(splitNotes, 20, yPosition)
  }
  
  doc.save(`invoice-${data.invoiceNumber}.pdf`)
}

// Classic Invoice Template
export const generateClassicInvoicePDF = (data: InvoiceData) => {
  const doc = new jsPDF()
  const pageWidth = doc.internal.pageSize.width
  
  let yPosition = 30
  
  // Header
  doc.setFontSize(18)
  doc.setFont('helvetica', 'bold')
  doc.text('INVOICE', pageWidth / 2, yPosition, { align: 'center' })
  
  yPosition += 20
  
  // Company Info
  doc.setFontSize(12)
  doc.text(data.senderName || 'Your Company', 20, yPosition)
  yPosition += 6
  
  if (data.senderAddress) {
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(10)
    doc.text(data.senderAddress, 20, yPosition)
    yPosition += 5
  }
  
  if (data.senderCity) {
    doc.text(data.senderCity, 20, yPosition)
    yPosition += 5
  }
  
  if (data.senderEmail) {
    doc.text(data.senderEmail, 20, yPosition)
    yPosition += 5
  }
  
  if (data.senderPhone) {
    doc.text(data.senderPhone, 20, yPosition)
    yPosition += 15
  }
  
  // Invoice Details
  doc.setFont('helvetica', 'bold')
  doc.text(`Invoice Number: ${data.invoiceNumber}`, 20, yPosition)
  yPosition += 6
  doc.text(`Date: ${new Date(data.invoiceDate).toLocaleDateString()}`, 20, yPosition)
  yPosition += 6
  doc.text(`Due Date: ${new Date(data.dueDate).toLocaleDateString()}`, 20, yPosition)
  
  yPosition += 20
  
  // Bill To
  doc.text('Bill To:', 20, yPosition)
  yPosition += 8
  
  doc.setFont('helvetica', 'normal')
  if (data.clientName) {
    doc.text(data.clientName, 20, yPosition)
    yPosition += 5
  }
  if (data.clientAddress) {
    doc.text(data.clientAddress, 20, yPosition)
    yPosition += 5
  }
  if (data.clientCity) {
    doc.text(data.clientCity, 20, yPosition)
    yPosition += 5
  }
  if (data.clientEmail) {
    doc.text(data.clientEmail, 20, yPosition)
    yPosition += 15
  }
  
  // Items Table
  doc.setFont('helvetica', 'bold')
  doc.line(20, yPosition, pageWidth - 20, yPosition)
  yPosition += 8
  
  doc.text('Description', 20, yPosition)
  doc.text('Qty', 120, yPosition)
  doc.text('Rate', 140, yPosition)
  doc.text('Amount', pageWidth - 20, yPosition, { align: 'right' })
  
  yPosition += 5
  doc.line(20, yPosition, pageWidth - 20, yPosition)
  yPosition += 8
  
  doc.setFont('helvetica', 'normal')
  let subtotal = 0
  
  data.items.forEach((item) => {
    const amount = item.quantity * item.rate
    subtotal += amount
    
    doc.text(item.description, 20, yPosition)
    doc.text(item.quantity.toString(), 120, yPosition)
    doc.text(`$${item.rate.toFixed(2)}`, 140, yPosition)
    doc.text(`$${amount.toFixed(2)}`, pageWidth - 20, yPosition, { align: 'right' })
    
    yPosition += 6
  })
  
  yPosition += 5
  doc.line(20, yPosition, pageWidth - 20, yPosition)
  yPosition += 10
  
  // Totals
  const tax = (subtotal * data.taxRate) / 100
  const total = subtotal + tax
  
  doc.text('Subtotal:', pageWidth - 80, yPosition)
  doc.text(`$${subtotal.toFixed(2)}`, pageWidth - 20, yPosition, { align: 'right' })
  
  yPosition += 6
  doc.text(`Tax (${data.taxRate}%):`, pageWidth - 80, yPosition)
  doc.text(`$${tax.toFixed(2)}`, pageWidth - 20, yPosition, { align: 'right' })
  
  yPosition += 8
  doc.setFont('helvetica', 'bold')
  doc.text('Total:', pageWidth - 80, yPosition)
  doc.text(`$${total.toFixed(2)}`, pageWidth - 20, yPosition, { align: 'right' })
  
  // Notes
  if (data.notes) {
    yPosition += 20
    doc.setFont('helvetica', 'bold')
    doc.text('Notes:', 20, yPosition)
    doc.setFont('helvetica', 'normal')
    yPosition += 8
    const splitNotes = doc.splitTextToSize(data.notes, pageWidth - 40)
    doc.text(splitNotes, 20, yPosition)
  }
  
  doc.save(`invoice-${data.invoiceNumber}.pdf`)
}

// Modern Payslip Template
export const generateModernPayslipPDF = (data: PayslipData) => {
  const doc = new jsPDF()
  const pageWidth = doc.internal.pageSize.width
  
  // Colors
  const primaryColor = [59, 130, 246]
  const textColor = [55, 65, 81]
  const lightGray = [243, 244, 246]
  
  let yPosition = 20
  
  // Header
  if (data.logo) {
    try {
      doc.addImage(data.logo, 'JPEG', 20, yPosition, 30, 20)
    } catch (e) {
      console.warn('Could not add logo to PDF')
    }
  }
  
  doc.setFontSize(20)
  doc.setFont('helvetica', 'bold')
  doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2])
  doc.text(data.companyName || 'Company Name', data.logo ? 60 : 20, yPosition + 12)
  
  doc.setFontSize(24)
  doc.setTextColor(textColor[0], textColor[1], textColor[2])
  doc.text('SALARY SLIP', pageWidth - 20, yPosition + 12, { align: 'right' })
  
  yPosition += 35
  
  // Company and Employee Info
  doc.setFontSize(10)
  doc.setFont('helvetica', 'normal')
  
  // Company Info
  const companyLines = [
    data.companyAddress,
    data.companyCity
  ].filter(Boolean)
  
  companyLines.forEach((line, index) => {
    doc.text(line, 20, yPosition + (index * 5))
  })
  
  // Employee Info
  doc.setFont('helvetica', 'bold')
  doc.text('Employee Information:', pageWidth - 100, yPosition)
  doc.setFont('helvetica', 'normal')
  
  const employeeInfo = [
    `Name: ${data.employeeName}`,
    `ID: ${data.employeeId}`,
    `Department: ${data.department}`,
    `Designation: ${data.designation}`,
    `Joining Date: ${data.dateOfJoining ? new Date(data.dateOfJoining).toLocaleDateString() : ''}`
  ].filter(info => info.split(': ')[1])
  
  employeeInfo.forEach((line, index) => {
    doc.text(line, pageWidth - 100, yPosition + 10 + (index * 5))
  })
  
  yPosition += Math.max(companyLines.length, employeeInfo.length + 2) * 5 + 20
  
  // Pay Period
  doc.setFont('helvetica', 'bold')
  doc.text(`Pay Period: ${data.payPeriod}`, 20, yPosition)
  doc.text(`Pay Date: ${new Date(data.payDate).toLocaleDateString()}`, pageWidth - 80, yPosition)
  
  yPosition += 25
  
  // Earnings Section
  doc.setFillColor(lightGray[0], lightGray[1], lightGray[2])
  doc.rect(20, yPosition - 5, (pageWidth - 50) / 2, 12, 'F')
  
  doc.setFont('helvetica', 'bold')
  doc.text('EARNINGS', 25, yPosition + 2)
  
  yPosition += 15
  doc.setFont('helvetica', 'normal')
  
  const earnings = [
    { label: 'Basic Salary', amount: data.basicSalary },
    { label: 'HRA', amount: data.hra },
    { label: 'Travel Allowance', amount: data.travelAllowance },
    { label: 'Medical Allowance', amount: data.medicalAllowance },
    { label: 'Other Allowances', amount: data.otherAllowances }
  ]
  
  earnings.forEach((item) => {
    if (item.amount > 0) {
      doc.text(item.label, 25, yPosition)
      doc.text(`$${item.amount.toFixed(2)}`, (pageWidth - 50) / 2 + 15, yPosition, { align: 'right' })
      yPosition += 6
    }
  })
  
  const grossEarnings = earnings.reduce((sum, item) => sum + item.amount, 0)
  yPosition += 5
  doc.setFont('helvetica', 'bold')
  doc.text('Gross Earnings:', 25, yPosition)
  doc.text(`$${grossEarnings.toFixed(2)}`, (pageWidth - 50) / 2 + 15, yPosition, { align: 'right' })
  
  // Deductions Section (right side)
  yPosition = yPosition - earnings.filter(e => e.amount > 0).length * 6 - 20
  
  doc.setFillColor(lightGray[0], lightGray[1], lightGray[2])
  doc.rect((pageWidth - 50) / 2 + 30, yPosition - 5, (pageWidth - 50) / 2, 12, 'F')
  
  doc.setFont('helvetica', 'bold')
  doc.text('DEDUCTIONS', (pageWidth - 50) / 2 + 35, yPosition + 2)
  
  yPosition += 15
  doc.setFont('helvetica', 'normal')
  
  const deductions = [
    { label: 'PF', amount: data.pf },
    { label: 'ESI', amount: data.esi },
    { label: 'TDS', amount: data.tds },
    { label: 'Other Deductions', amount: data.otherDeductions }
  ]
  
  deductions.forEach((item) => {
    if (item.amount > 0) {
      doc.text(item.label, (pageWidth - 50) / 2 + 35, yPosition)
      doc.text(`$${item.amount.toFixed(2)}`, pageWidth - 25, yPosition, { align: 'right' })
      yPosition += 6
    }
  })
  
  const totalDeductions = deductions.reduce((sum, item) => sum + item.amount, 0)
  yPosition += 5
  doc.setFont('helvetica', 'bold')
  doc.text('Total Deductions:', (pageWidth - 50) / 2 + 35, yPosition)
  doc.text(`$${totalDeductions.toFixed(2)}`, pageWidth - 25, yPosition, { align: 'right' })
  
  // Net Pay
  yPosition += 20
  const netPay = grossEarnings - totalDeductions
  
  doc.setFillColor(primaryColor[0], primaryColor[1], primaryColor[2])
  doc.rect(20, yPosition - 5, pageWidth - 40, 15, 'F')
  doc.setTextColor(255, 255, 255)
  doc.setFontSize(14)
  doc.text('NET PAY:', 25, yPosition + 5)
  doc.text(`$${netPay.toFixed(2)}`, pageWidth - 25, yPosition + 5, { align: 'right' })
  
  doc.save(`payslip-${data.employeeId || 'employee'}-${data.payPeriod}.pdf`)
}

// Classic Payslip Template
export const generateClassicPayslipPDF = (data: PayslipData) => {
  const doc = new jsPDF()
  const pageWidth = doc.internal.pageSize.width
  
  let yPosition = 30
  
  // Header
  doc.setFontSize(18)
  doc.setFont('helvetica', 'bold')
  doc.text('SALARY SLIP', pageWidth / 2, yPosition, { align: 'center' })
  
  yPosition += 20
  
  // Company Info
  doc.setFontSize(12)
  doc.text(data.companyName || 'Company Name', pageWidth / 2, yPosition, { align: 'center' })
  yPosition += 8
  
  if (data.companyAddress) {
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(10)
    doc.text(data.companyAddress, pageWidth / 2, yPosition, { align: 'center' })
    yPosition += 5
  }
  
  if (data.companyCity) {
    doc.text(data.companyCity, pageWidth / 2, yPosition, { align: 'center' })
    yPosition += 15
  }
  
  // Employee Details
  doc.line(20, yPosition, pageWidth - 20, yPosition)
  yPosition += 10
  
  doc.setFont('helvetica', 'normal')
  doc.text(`Employee Name: ${data.employeeName}`, 20, yPosition)
  doc.text(`Employee ID: ${data.employeeId}`, pageWidth - 80, yPosition)
  yPosition += 8
  
  doc.text(`Department: ${data.department}`, 20, yPosition)
  doc.text(`Designation: ${data.designation}`, pageWidth - 80, yPosition)
  yPosition += 8
  
  doc.text(`Pay Period: ${data.payPeriod}`, 20, yPosition)
  doc.text(`Pay Date: ${new Date(data.payDate).toLocaleDateString()}`, pageWidth - 80, yPosition)
  
  yPosition += 15
  doc.line(20, yPosition, pageWidth - 20, yPosition)
  yPosition += 15
  
  // Earnings and Deductions Table
  doc.setFont('helvetica', 'bold')
  doc.text('EARNINGS', 30, yPosition)
  doc.text('AMOUNT', 80, yPosition)
  doc.text('DEDUCTIONS', 110, yPosition)
  doc.text('AMOUNT', 160, yPosition)
  
  yPosition += 8
  doc.line(20, yPosition, pageWidth - 20, yPosition)
  yPosition += 8
  
  doc.setFont('helvetica', 'normal')
  
  const earnings = [
    { label: 'Basic Salary', amount: data.basicSalary },
    { label: 'HRA', amount: data.hra },
    { label: 'Travel Allowance', amount: data.travelAllowance },
    { label: 'Medical Allowance', amount: data.medicalAllowance },
    { label: 'Other Allowances', amount: data.otherAllowances }
  ].filter(item => item.amount > 0)
  
  const deductions = [
    { label: 'PF', amount: data.pf },
    { label: 'ESI', amount: data.esi },
    { label: 'TDS', amount: data.tds },
    { label: 'Other Deductions', amount: data.otherDeductions }
  ].filter(item => item.amount > 0)
  
  const maxRows = Math.max(earnings.length, deductions.length)
  
  for (let i = 0; i < maxRows; i++) {
    if (earnings[i]) {
      doc.text(earnings[i].label, 25, yPosition)
      doc.text(`$${earnings[i].amount.toFixed(2)}`, 80, yPosition)
    }
    
    if (deductions[i]) {
      doc.text(deductions[i].label, 110, yPosition)
      doc.text(`$${deductions[i].amount.toFixed(2)}`, 160, yPosition)
    }
    
    yPosition += 6
  }
  
  yPosition += 5
  doc.line(20, yPosition, pageWidth - 20, yPosition)
  yPosition += 8
  
  // Totals
  const grossEarnings = earnings.reduce((sum, item) => sum + item.amount, 0)
  const totalDeductions = deductions.reduce((sum, item) => sum + item.amount, 0)
  const netPay = grossEarnings - totalDeductions
  
  doc.setFont('helvetica', 'bold')
  doc.text('Gross Earnings:', 25, yPosition)
  doc.text(`$${grossEarnings.toFixed(2)}`, 80, yPosition)
  doc.text('Total Deductions:', 110, yPosition)
  doc.text(`$${totalDeductions.toFixed(2)}`, 160, yPosition)
  
  yPosition += 15
  doc.line(20, yPosition, pageWidth - 20, yPosition)
  yPosition += 10
  
  doc.setFontSize(12)
  doc.text('NET PAY:', pageWidth / 2 - 20, yPosition)
  doc.text(`$${netPay.toFixed(2)}`, pageWidth / 2 + 10, yPosition)
  
  doc.save(`payslip-${data.employeeId || 'employee'}-${data.payPeriod}.pdf`)
}

// Main export functions
export const generateInvoicePDF = (data: InvoiceData, template: 'modern' | 'classic' = 'modern') => {
  if (template === 'modern') {
    generateModernInvoicePDF(data)
  } else {
    generateClassicInvoicePDF(data)
  }
}

export const generatePayslipPDF = (data: PayslipData, template: 'modern' | 'classic' = 'modern') => {
  if (template === 'modern') {
    generateModernPayslipPDF(data)
  } else {
    generateClassicPayslipPDF(data)
  }
}
