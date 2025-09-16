import { useState } from 'react'
import { FileText, Receipt, Shield, Sparkles } from 'lucide-react'
import InvoiceGenerator from './components/InvoiceGenerator'
import PayslipGenerator from './components/PayslipGenerator'
import './App.css'

type ActiveTab = 'invoice' | 'payslip'

function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('invoice')

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <header className="bg-white/95 backdrop-blur-sm border-b border-gray-200/50 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Sparkles className="h-6 w-6 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
                  Smart Invoice & Payslip Generator
                </h1>
                <p className="text-sm text-gray-500 mt-0.5">Professional documents in seconds</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 bg-green-50 px-4 py-2 rounded-full border border-green-200">
              <Shield className="h-4 w-4 text-green-600" />
              <span className="text-sm font-medium text-green-800">100% Privacy Protected</span>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="bg-white/80 backdrop-blur-sm border-b border-gray-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-1">
            <button
              onClick={() => setActiveTab('invoice')}
              className={`relative py-4 px-6 font-medium text-sm transition-all duration-200 rounded-t-lg ${
                activeTab === 'invoice'
                  ? 'bg-white text-blue-600 shadow-sm border-t border-l border-r border-gray-200'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <Receipt className="inline-block w-5 h-5 mr-2" />
              Invoice Generator
              {activeTab === 'invoice' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 to-indigo-500"></div>
              )}
            </button>
            <button
              onClick={() => setActiveTab('payslip')}
              className={`relative py-4 px-6 font-medium text-sm transition-all duration-200 rounded-t-lg ${
                activeTab === 'payslip'
                  ? 'bg-white text-blue-600 shadow-sm border-t border-l border-r border-gray-200'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <FileText className="inline-block w-5 h-5 mr-2" />
              Payslip Generator
              {activeTab === 'payslip' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 to-indigo-500"></div>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              {activeTab === 'invoice' ? 'Create Professional Invoices' : 'Generate Salary Slips'}
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              {activeTab === 'invoice' 
                ? 'Create detailed invoices with itemized services, tax calculations, and professional templates. Perfect for freelancers and small businesses.'
                : 'Generate comprehensive salary slips with earnings, deductions, and net pay calculations. Maintain professional payroll records with ease.'
              }
            </p>
          </div>
        </div>
        
        {activeTab === 'invoice' ? (
          <InvoiceGenerator />
        ) : (
          <PayslipGenerator />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-500">
            <p className="text-sm">
              Built with privacy in mind • All data processing happens locally in your browser
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
