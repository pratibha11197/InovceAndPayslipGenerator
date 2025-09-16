import React, { useState } from 'react'
import { Plus, Trash2, Upload, Download, Eye, Sparkles, Building, User, FileText, Calculator } from 'lucide-react'
import { generateInvoicePDF } from '../utils/pdfGenerator'

export interface InvoiceData {
  // Sender Info
  senderName: string
  senderAddress: string
  senderCity: string
  senderEmail: string
  senderPhone: string
  
  // Client Info
  clientName: string
  clientAddress: string
  clientCity: string
  clientEmail: string
  
  // Invoice Details
  invoiceNumber: string
  invoiceDate: string
  dueDate: string
  
  // Items
  items: InvoiceItem[]
  
  // Tax and totals
  taxRate: number
  notes: string
  
  // Logo
  logo?: string
}

export interface InvoiceItem {
  id: string
  description: string
  quantity: number
  rate: number
}

const InvoiceGenerator: React.FC = () => {
  const [invoiceData, setInvoiceData] = useState<InvoiceData>({
    senderName: '',
    senderAddress: '',
    senderCity: '',
    senderEmail: '',
    senderPhone: '',
    clientName: '',
    clientAddress: '',
    clientCity: '',
    clientEmail: '',
    invoiceNumber: `INV-${Date.now()}`,
    invoiceDate: new Date().toISOString().split('T')[0],
    dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    items: [{ id: '1', description: '', quantity: 1, rate: 0 }],
    taxRate: 0,
    notes: '',
  })

  const [template, setTemplate] = useState<'modern' | 'classic'>('modern')
  const [isGenerating, setIsGenerating] = useState(false)

  const handleInputChange = (field: keyof InvoiceData, value: string | number) => {
    setInvoiceData(prev => ({ ...prev, [field]: value }))
  }

  const handleItemChange = (id: string, field: keyof InvoiceItem, value: string | number) => {
    setInvoiceData(prev => ({
      ...prev,
      items: prev.items.map(item => 
        item.id === id ? { ...item, [field]: value } : item
      )
    }))
  }

  const addItem = () => {
    const newItem: InvoiceItem = {
      id: Date.now().toString(),
      description: '',
      quantity: 1,
      rate: 0
    }
    setInvoiceData(prev => ({ ...prev, items: [...prev.items, newItem] }))
  }

  const removeItem = (id: string) => {
    if (invoiceData.items.length > 1) {
      setInvoiceData(prev => ({
        ...prev,
        items: prev.items.filter(item => item.id !== id)
      }))
    }
  }

  const handleLogoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setInvoiceData(prev => ({ ...prev, logo: e.target?.result as string }))
      }
      reader.readAsDataURL(file)
    }
  }

  const calculateSubtotal = () => {
    return invoiceData.items.reduce((sum, item) => sum + (item.quantity * item.rate), 0)
  }

  const calculateTax = () => {
    return (calculateSubtotal() * invoiceData.taxRate) / 100
  }

  const calculateTotal = () => {
    return calculateSubtotal() + calculateTax()
  }

  const handleGeneratePDF = async () => {
    setIsGenerating(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 500))
      generateInvoicePDF(invoiceData, template)
    } catch (error) {
      console.error('Error generating PDF:', error)
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <div className="grid lg:grid-cols-5 gap-8">
      {/* Form Section */}
      <div className="lg:col-span-3 space-y-8">
        
        {/* Template Selection */}
        <div className="form-section">
          <div className="section-title flex items-center">
            <Sparkles className="w-5 h-5 mr-2 text-blue-600" />
            Template & Branding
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
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg mx-auto mb-2"></div>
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
                  id="logo-upload"
                />
                <label
                  htmlFor="logo-upload"
                  className="btn-outline cursor-pointer flex items-center"
                >
                  <Upload className="w-4 h-4 mr-2" />
                  Upload Logo
                </label>
                {invoiceData.logo && (
                  <div className="relative">
                    <img
                      src={invoiceData.logo}
                      alt="Company Logo"
                      className="h-16 w-16 object-contain border-2 border-gray-200 rounded-xl p-2 bg-white"
                    />
                    <div className="absolute -top-2 -right-2 w-5 h-5 bg-green-500 rounded-full border-2 border-white flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Business Information */}
        <div className="form-section">
          <div className="section-title flex items-center">
            <Building className="w-5 h-5 mr-2 text-blue-600" />
            Your Business Information
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="form-label">Business Name *</label>
              <input
                type="text"
                value={invoiceData.senderName}
                onChange={(e) => handleInputChange('senderName', e.target.value)}
                className="form-input"
                placeholder="Your business name"
                required
              />
            </div>
            <div>
              <label className="form-label">Email Address *</label>
              <input
                type="email"
                value={invoiceData.senderEmail}
                onChange={(e) => handleInputChange('senderEmail', e.target.value)}
                className="form-input"
                placeholder="business@example.com"
                required
              />
            </div>
            <div>
              <label className="form-label">Street Address</label>
              <input
                type="text"
                value={invoiceData.senderAddress}
                onChange={(e) => handleInputChange('senderAddress', e.target.value)}
                className="form-input"
                placeholder="123 Business Street"
              />
            </div>
            <div>
              <label className="form-label">Phone Number</label>
              <input
                type="tel"
                value={invoiceData.senderPhone}
                onChange={(e) => handleInputChange('senderPhone', e.target.value)}
                className="form-input"
                placeholder="+1 (555) 123-4567"
              />
            </div>
            <div className="md:col-span-2">
              <label className="form-label">City, State, ZIP Code</label>
              <input
                type="text"
                value={invoiceData.senderCity}
                onChange={(e) => handleInputChange('senderCity', e.target.value)}
                className="form-input"
                placeholder="City, State 12345"
              />
            </div>
          </div>
        </div>

        {/* Client Information */}
        <div className="form-section">
          <div className="section-title flex items-center">
            <User className="w-5 h-5 mr-2 text-blue-600" />
            Client Information
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="form-label">Client Name *</label>
              <input
                type="text"
                value={invoiceData.clientName}
                onChange={(e) => handleInputChange('clientName', e.target.value)}
                className="form-input"
                placeholder="Client or company name"
                required
              />
            </div>
            <div>
              <label className="form-label">Client Email</label>
              <input
                type="email"
                value={invoiceData.clientEmail}
                onChange={(e) => handleInputChange('clientEmail', e.target.value)}
                className="form-input"
                placeholder="client@example.com"
              />
            </div>
            <div>
              <label className="form-label">Client Address</label>
              <input
                type="text"
                value={invoiceData.clientAddress}
                onChange={(e) => handleInputChange('clientAddress', e.target.value)}
                className="form-input"
                placeholder="Client street address"
              />
            </div>
            <div>
              <label className="form-label">City, State, ZIP Code</label>
              <input
                type="text"
                value={invoiceData.clientCity}
                onChange={(e) => handleInputChange('clientCity', e.target.value)}
                className="form-input"
                placeholder="City, State 12345"
              />
            </div>
          </div>
        </div>

        {/* Invoice Details */}
        <div className="form-section">
          <div className="section-title flex items-center">
            <FileText className="w-5 h-5 mr-2 text-blue-600" />
            Invoice Details
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="form-label">Invoice Number *</label>
              <input
                type="text"
                value={invoiceData.invoiceNumber}
                onChange={(e) => handleInputChange('invoiceNumber', e.target.value)}
                className="form-input"
                required
              />
            </div>
            <div>
              <label className="form-label">Invoice Date *</label>
              <input
                type="date"
                value={invoiceData.invoiceDate}
                onChange={(e) => handleInputChange('invoiceDate', e.target.value)}
                className="form-input"
                required
              />
            </div>
            <div>
              <label className="form-label">Due Date *</label>
              <input
                type="date"
                value={invoiceData.dueDate}
                onChange={(e) => handleInputChange('dueDate', e.target.value)}
                className="form-input"
                required
              />
            </div>
          </div>
        </div>

        {/* Items Section */}
        <div className="form-section">
          <div className="section-title flex items-center">
            <Calculator className="w-5 h-5 mr-2 text-blue-600" />
            Invoice Items
          </div>
          <div className="space-y-4">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left text-sm font-semibold text-gray-600 pb-2">Description</th>
                    <th className="text-left text-sm font-semibold text-gray-600 pb-2 w-24">Qty</th>
                    <th className="text-left text-sm font-semibold text-gray-600 pb-2 w-32">Rate</th>
                    <th className="text-left text-sm font-semibold text-gray-600 pb-2 w-32">Amount</th>
                    <th className="w-12 pb-2"></th>
                  </tr>
                </thead>
                <tbody>
                  {invoiceData.items.map((item) => (
                    <tr key={item.id} className="group border-b border-gray-100">
                      <td className="py-3">
                        <input
                          type="text"
                          value={item.description}
                          onChange={(e) => handleItemChange(item.id, 'description', e.target.value)}
                          className="form-input"
                          placeholder="Item description"
                        />
                      </td>
                      <td className="py-3 pl-3">
                        <input
                          type="number"
                          value={item.quantity}
                          onChange={(e) => handleItemChange(item.id, 'quantity', parseFloat(e.target.value) || 0)}
                          className="form-input"
                          min="0"
                          step="0.01"
                        />
                      </td>
                      <td className="py-3 pl-3">
                        <input
                          type="number"
                          value={item.rate}
                          onChange={(e) => handleItemChange(item.id, 'rate', parseFloat(e.target.value) || 0)}
                          className="form-input"
                          min="0"
                          step="0.01"
                          placeholder="0.00"
                        />
                      </td>
                      <td className="py-3 pl-3">
                        <div className="form-input bg-gray-50 text-gray-600 font-semibold">
                          ${(item.quantity * item.rate).toFixed(2)}
                        </div>
                      </td>
                      <td className="py-3 pl-3">
                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                          disabled={invoiceData.items.length === 1}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <button
              type="button"
              onClick={addItem}
              className="btn-outline flex items-center"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Item
            </button>
          </div>
        </div>

        {/* Final Details */}
        <div className="form-section">
          <div className="section-title">Additional Details</div>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="form-label">Tax Rate (%)</label>
              <input
                type="number"
                value={invoiceData.taxRate}
                onChange={(e) => handleInputChange('taxRate', parseFloat(e.target.value) || 0)}
                className="form-input"
                min="0"
                step="0.01"
                placeholder="0.00"
              />
              <p className="text-xs text-gray-500 mt-1">Enter tax percentage (e.g., 8.25 for 8.25%)</p>
            </div>
            <div>
              <label className="form-label">Notes</label>
              <textarea
                value={invoiceData.notes}
                onChange={(e) => handleInputChange('notes', e.target.value)}
                className="form-textarea"
                rows={3}
                placeholder="Payment terms, additional notes..."
              />
              <p className="text-xs text-gray-500 mt-1">Add any additional information for the client</p>
            </div>
          </div>
        </div>

        {/* Generate Button */}
        <div className="sticky bottom-4 z-10">
          <button
            onClick={handleGeneratePDF}
            disabled={isGenerating}
            className="btn-primary w-full flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isGenerating ? (
              <>
                <svg className="animate-spin h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Generating PDF...
              </>
            ) : (
              <>
                <Download className="w-5 h-5 mr-2" />
                Generate PDF Invoice
              </>
            )}
          </button>
        </div>
      </div>

      {/* Preview Section */}
      <div className="lg:col-span-2 space-y-6">
        <div className="glass-card rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Eye className="w-5 h-5 mr-2" />
            Live Preview
          </h3>
          <div className="min-h-96 flex flex-col items-center justify-center text-gray-500 bg-gradient-to-br from-gray-50 to-blue-50 rounded-xl border-2 border-dashed border-gray-200">
            <Eye className="w-16 h-16 mb-4 opacity-50" />
            <p className="text-lg font-medium">Invoice Preview</p>
            <p className="text-sm">Fill in the form to see live preview</p>
          </div>
        </div>
        
        {/* Summary Card */}
        {invoiceData.senderName && (
          <div className="glass-card rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Invoice Summary</h3>
            <div className="space-y-4">
              <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200">
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600">Subtotal:</span>
                    <span className="font-semibold">${calculateSubtotal().toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600">Tax ({invoiceData.taxRate}%):</span>
                    <span className="font-semibold">${calculateTax().toFixed(2)}</span>
                  </div>
                  <div className="border-t border-blue-300 pt-3">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-bold text-gray-900">Total:</span>
                      <span className="text-xl font-bold text-blue-600">${calculateTotal().toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Invoice Info */}
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="font-medium text-gray-900">Invoice #</p>
                  <p className="text-gray-600">{invoiceData.invoiceNumber}</p>
                </div>
                <div>
                  <p className="font-medium text-gray-900">Date</p>
                  <p className="text-gray-600">{invoiceData.invoiceDate}</p>
                </div>
                <div>
                  <p className="font-medium text-gray-900">Due Date</p>
                  <p className="text-gray-600">{invoiceData.dueDate}</p>
                </div>
                <div>
                  <p className="font-medium text-gray-900">Items</p>
                  <p className="text-gray-600">{invoiceData.items.length}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default InvoiceGenerator
