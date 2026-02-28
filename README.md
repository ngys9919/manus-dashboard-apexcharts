<div align="center">

# Bank Financial Dashboard

[![React](https://img.shields.io/badge/React-19.2-61DAFB?logo=react)](https://react.dev)
[![ApexCharts](https://img.shields.io/badge/ApexCharts-5.3-00D9FF?logo=apexcharts)](https://apexcharts.com)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.1-06B6D4?logo=tailwindcss)](https://tailwindcss.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?logo=typescript)](https://www.typescriptlang.org)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)

**Interactive financial analytics dashboard with real-time data visualization**

[Live Demo](https://3000-iqglvqd1nb498yezla2pr-04e2ff0c.sg1.manus.computer) · [Report Bug](https://github.com/ngys9919/manus-dashboard-apexcharts/issues) · [Request Feature](https://github.com/ngys9919/manus-dashboard-apexcharts/issues)

</div>

---

## Screenshot

![Screenshot](screenshot.png)

---

## About

**Bank Financial Dashboard** is a modern, interactive web application designed to visualize and analyze bank financial performance data from 2020 to 2025. Built with React 19 and ApexCharts, the dashboard provides comprehensive quarterly financial insights through multiple visualization types, including area charts, line graphs, and detailed data tables.

The dashboard transforms raw financial data into actionable insights, enabling stakeholders to track revenue trends, profitability metrics, asset growth, and key financial ratios at a glance. With a professional design aesthetic and smooth interactive transitions, it serves as an ideal tool for financial analysis and reporting.

### Key Features

| Feature | Description |
|---------|-------------|
| **KPI Cards** | Real-time display of key metrics (Revenue, Net Income, Total Assets, ROE) with trend indicators |
| **Revenue & Expenses Trend** | Dual-axis area chart tracking revenue and expense patterns over 24 quarters |
| **Net Income Progression** | Line chart visualizing profitability trajectory with smooth animations |
| **Financial Ratios Analysis** | Multi-line chart comparing ROA, ROE, and Net Interest Margin trends |
| **Quarterly Breakdown** | Comprehensive data table with sortable columns for detailed metric inspection |
| **Interactive Charts** | ApexCharts toolbar for zoom, pan, selection, and data export (SVG, PNG, CSV) |
| **Responsive Design** | Mobile-first layout that adapts seamlessly to all screen sizes |
| **Dark/Light Theme Support** | Built-in theme switching capability for user preference |

---

## Tech Stack

| Category | Technology |
|----------|-----------|
| **Frontend Framework** | React 19.2 |
| **Charting Library** | ApexCharts 5.3 |
| **Styling** | Tailwind CSS 4.1 |
| **Language** | TypeScript 5.6 |
| **UI Components** | shadcn/ui with Radix UI |
| **Data Parsing** | PapaParse 5.5 |
| **Icons** | Lucide React 0.453 |
| **Build Tool** | Vite 7.1 |
| **Package Manager** | pnpm 10.4 |
| **Server** | Express 4.21 |
| **Animation** | Framer Motion 12.23 |

---

## Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Bank Dashboard                        │
├─────────────────────────────────────────────────────────┤
│                                                           │
│  ┌──────────────────────────────────────────────────┐   │
│  │         React 19 Application Layer               │   │
│  │  ┌─────────────────────────────────────────────┐ │   │
│  │  │  Dashboard Component                        │ │   │
│  │  │  ├─ KPI Cards (Revenue, Income, Assets)    │ │   │
│  │  │  ├─ Revenue & Expenses Chart                │ │   │
│  │  │  ├─ Net Income Chart                        │ │   │
│  │  │  ├─ Financial Ratios Chart                  │ │   │
│  │  │  └─ Quarterly Breakdown Table               │ │   │
│  │  └─────────────────────────────────────────────┘ │   │
│  └──────────────────────────────────────────────────┘   │
│                         │                                 │
│  ┌──────────────────────▼──────────────────────────┐   │
│  │      ApexCharts Visualization Engine            │   │
│  │  ├─ Area Charts (Revenue/Expenses)              │   │
│  │  ├─ Line Charts (Income, Ratios)                │   │
│  │  └─ Interactive Toolbar (Zoom, Pan, Export)     │   │
│  └──────────────────────────────────────────────────┘   │
│                         │                                 │
│  ┌──────────────────────▼──────────────────────────┐   │
│  │         Data Processing Layer                   │   │
│  │  ├─ useBankData Hook (CSV Parsing)              │   │
│  │  ├─ PapaParse CSV Parser                        │   │
│  │  └─ Data Transformation & Aggregation           │   │
│  └──────────────────────────────────────────────────┘   │
│                         │                                 │
│  ┌──────────────────────▼──────────────────────────┐   │
│  │       Data Source                               │   │
│  │  └─ bank_financial_mock_data.csv (24 quarters)  │   │
│  └──────────────────────────────────────────────────┘   │
│                                                           │
└─────────────────────────────────────────────────────────┘
```

---

## Project Structure

```
bank-dashboard/
├── client/
│   ├── public/
│   │   └── bank_financial_mock_data.csv    # Financial data source
│   ├── src/
│   │   ├── components/
│   │   │   ├── KPICard.tsx                 # Key performance indicator card
│   │   │   ├── ui/                         # shadcn/ui components
│   │   │   └── ...
│   │   ├── hooks/
│   │   │   └── useBankData.ts              # CSV data parsing hook
│   │   ├── pages/
│   │   │   ├── Dashboard.tsx               # Main dashboard page
│   │   │   └── ...
│   │   ├── contexts/
│   │   │   └── ThemeContext.tsx            # Theme management
│   │   ├── App.tsx                         # Main app component
│   │   ├── main.tsx                        # React entry point
│   │   └── index.css                       # Global styles & Tailwind config
│   └── index.html
├── server/
│   └── index.ts                            # Express server
├── package.json
├── vite.config.ts
├── tsconfig.json
├── tailwind.config.js
└── README.md
```

---

## Getting Started

### Prerequisites

- **Node.js** 18.0 or higher
- **pnpm** 10.0 or higher (or npm/yarn as alternative)
- **Git** for version control

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/ngys9919/manus-dashboard-apexcharts.git
   cd bank-dashboard
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Start the development server**
   ```bash
   pnpm dev
   ```

   The dashboard will be available at `http://localhost:3000`

### Build for Production

```bash
pnpm build
```

This generates optimized production files in the `dist/` directory.

### Preview Production Build

```bash
pnpm preview
```

### Type Checking

```bash
pnpm check
```

Runs TypeScript compiler to check for type errors without emitting files.

### Code Formatting

```bash
pnpm format
```

Formats all code files using Prettier.

---

## Usage

### Loading Financial Data

The dashboard automatically loads financial data from the CSV file located at `/public/bank_financial_mock_data.csv`. The data includes 24 quarters (2020 Q1 - 2025 Q4) with the following metrics:

- **Revenue Metrics**: Total Revenue, Interest Income, Non-Interest Income
- **Expense Metrics**: Total Expenses, Interest Expense, Operating Expense, Provision for Losses
- **Profitability**: Net Income
- **Balance Sheet**: Total Assets, Total Liabilities, Shareholders Equity
- **Deposits & Loans**: Customer Deposits, Loans Outstanding
- **Financial Ratios**: ROA, ROE, Net Interest Margin, Efficiency Ratio, Loan to Deposit Ratio

### Interacting with Charts

- **Zoom**: Use the zoom button in the chart toolbar or drag to select an area
- **Pan**: Click the pan button and drag to move across the chart
- **Reset**: Click the reset button to return to the original view
- **Export**: Download chart data as SVG, PNG, or CSV using the menu button

### Customizing Data

To use your own financial data:

1. Replace `bank_financial_mock_data.csv` in the `client/public/` directory
2. Ensure your CSV has the same column headers as the original
3. Restart the development server

---

## Deployment

### Deploy to Manus

The project is configured to deploy on Manus with built-in hosting and custom domain support:

1. Create a checkpoint of your project
2. Click the **Publish** button in the Management UI
3. Configure your custom domain in the Settings panel
4. Your dashboard will be live immediately

### Deploy to Vercel

1. Push your repository to GitHub
2. Connect your GitHub repo to Vercel
3. Vercel will auto-detect the Vite configuration
4. Your dashboard will be deployed automatically

### Deploy to Netlify

1. Push your repository to GitHub
2. Connect your GitHub repo to Netlify
3. Set build command: `pnpm build`
4. Set publish directory: `dist`
5. Deploy and your dashboard goes live

### Docker Deployment

```bash
# Build Docker image
docker build -t bank-dashboard .

# Run container
docker run -p 3000:3000 bank-dashboard
```

---

## Features in Development

- **Period Filtering**: Date range selectors to focus on specific quarters
- **Data Export**: Generate PDF reports with selected metrics
- **Comparative Analysis**: Year-over-year and quarter-over-quarter comparisons
- **Custom Alerts**: Threshold-based notifications for key metrics
- **Real-time Data Integration**: Connect to live financial data APIs

---

## Contributing

We welcome contributions! Here's how you can help:

### Fork & Clone

```bash
git clone https://github.com/YOUR_USERNAME/manus-dashboard-apexcharts.git
cd bank-dashboard
```

### Create a Feature Branch

```bash
git checkout -b feature/amazing-feature
```

### Make Your Changes

- Follow the existing code style
- Add tests for new features
- Update documentation as needed

### Commit & Push

```bash
git add .
git commit -m "feat: add amazing feature"
git push origin feature/amazing-feature
```

### Open a Pull Request

Submit your PR with a clear description of changes and why they're beneficial.

---

## Troubleshooting

### Dashboard Not Loading

- Ensure the CSV file exists at `client/public/bank_financial_mock_data.csv`
- Check browser console for errors (F12 → Console tab)
- Verify that the development server is running (`pnpm dev`)

### Charts Not Displaying

- Clear browser cache (Ctrl+Shift+Delete or Cmd+Shift+Delete)
- Restart the development server
- Check that ApexCharts is properly installed (`pnpm install apexcharts react-apexcharts`)

### TypeScript Errors

- Run `pnpm check` to identify type issues
- Ensure all dependencies are installed with `pnpm install`
- Check that TypeScript version matches `5.6.3`

---

## License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

## Acknowledgements

- **ApexCharts** — Modern charting library for interactive visualizations
- **React** — JavaScript library for building user interfaces
- **Tailwind CSS** — Utility-first CSS framework for rapid UI development
- **shadcn/ui** — High-quality React components built on Radix UI
- **Vite** — Next-generation frontend build tool
- **TypeScript** — Typed superset of JavaScript for safer code

---

<div align="center">

**Made with ❤️ by the Bank Dashboard Team**

[⭐ Star this repo](https://github.com/ngys9919/manus-dashboard-apexcharts) if you find it helpful!

[Report Issues](https://github.com/ngys9919/manus-dashboard-apexcharts/issues) · [Discussions](https://github.com/ngys9919/manus-dashboard-apexcharts/discussions)

</div>
