# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

# Smart Invoice & Payslip Generator

A privacy-friendly web application that allows freelancers and small businesses to generate professional invoices and salary slips in PDF format. All processing happens entirely in the browser with no server-side storage of sensitive data.

## 🚀 Features

### Invoice Generator
- **Professional Templates**: Choose from modern and classic templates
- **Complete Invoice Details**: Add sender/client information, itemized services
- **Automatic Calculations**: Auto-calculate subtotals, taxes, and totals
- **Logo Upload**: Include your company logo
- **PDF Export**: Generate and download PDF invoices
- **Custom Tax Rates**: Set custom tax percentages

### Payslip Generator
- **Salary Components**: Handle basic salary, allowances, and deductions
- **Employee Information**: Complete employee and company details
- **Automatic Net Pay**: Auto-calculate gross earnings and net pay
- **Professional Format**: Clean, readable payslip layout
- **PDF Export**: Generate and download PDF payslips

### Privacy & Security
- **Client-Side Only**: All data processing happens in your browser
- **No Data Storage**: No information is sent to or stored on any server
- **Offline Capable**: Works without internet after initial load

## 🛠️ Tech Stack

- **Frontend**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **PDF Generation**: jsPDF
- **Icons**: Lucide React
- **Deployment**: Vercel/Netlify ready

## 📦 Installation & Setup

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Local Development

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd smart-invoice-payslip-generator
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## 🚀 Deployment

### Deploy to Vercel

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   vercel --prod
   ```

### Deploy to Netlify

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy via Netlify CLI**
   ```bash
   npm install -g netlify-cli
   netlify deploy --prod --dir=dist
   ```

### Deploy via GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Netlify
on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Build
        run: npm run build
      
      - name: Deploy to Netlify
        uses: nwtgck/actions-netlify@v2.0
        with:
          publish-dir: './dist'
        env:
          NETLIFY_AUTH_TOKEN: ${{ secrets.NETLIFY_AUTH_TOKEN }}
          NETLIFY_SITE_ID: ${{ secrets.NETLIFY_SITE_ID }}
```

## 🎯 Usage Guide

### Creating an Invoice

1. **Select Invoice Tab**: Click on "Invoice Generator" in the navigation
2. **Choose Template**: Select between Modern or Classic template
3. **Upload Logo**: (Optional) Add your company logo
4. **Fill Information**: 
   - Add your business information
   - Enter client details
   - Set invoice number, dates
5. **Add Items**: 
   - Describe services/products
   - Set quantities and rates
   - Add/remove items as needed
6. **Set Tax**: Enter applicable tax rate percentage
7. **Add Notes**: (Optional) Include payment terms or notes
8. **Generate PDF**: Click "Generate PDF Invoice" to download

### Creating a Payslip

1. **Select Payslip Tab**: Click on "Payslip Generator" 
2. **Choose Template**: Select template style
3. **Company Details**: Enter company information
4. **Employee Information**: Add employee details
5. **Pay Period**: Set pay period and pay date
6. **Earnings**: Enter salary components (basic, HRA, allowances)
7. **Deductions**: Add deductions (PF, ESI, TDS, etc.)
8. **Generate PDF**: Click "Generate PDF Payslip" to download

## 🏗️ Project Structure

```
src/
├── components/
│   ├── InvoiceGenerator.tsx    # Invoice creation form and logic
│   └── PayslipGenerator.tsx    # Payslip creation form and logic
├── utils/
│   └── pdfGenerator.ts         # PDF generation utilities
├── App.tsx                     # Main application component
├── main.tsx                    # Application entry point
└── index.css                   # Global styles and Tailwind CSS
```

## 🔧 Configuration

### Tailwind CSS
The project uses Tailwind CSS for styling. Configuration is in `tailwind.config.js`.

### TypeScript
TypeScript configuration is in `tsconfig.json` and `tsconfig.app.json`.

### Vite
Build tool configuration is in `vite.config.ts`.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

If you encounter any issues:

1. Check the [Issues](https://github.com/your-username/smart-invoice-payslip-generator/issues) page
2. Create a new issue with detailed description
3. Include error messages and browser console output

## 🔒 Privacy Notice

This application is designed with privacy as a core principle:

- **No Data Transmission**: All data remains in your browser
- **No Tracking**: No analytics or tracking scripts
- **No Storage**: No data is stored on external servers
- **No Accounts**: No registration or login required

Your sensitive business and employee information never leaves your device.

## 🎨 Customization

### Adding New Templates
To add new PDF templates, modify the `src/utils/pdfGenerator.ts` file and add your template functions.

### Styling Changes
Update styles in `src/index.css` or modify Tailwind classes in components.

### Additional Fields
Extend the `InvoiceData` or `PayslipData` interfaces in respective component files to add new fields.

---

**Built with ❤️ for freelancers and small businesses**

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
