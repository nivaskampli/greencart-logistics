# GreenCart Logistics - Delivery Management Dashboard

A comprehensive full-stack web application for managing eco-friendly delivery operations, featuring real-time KPI tracking, delivery simulation, and operational management tools.

## 🌟 Features

### Dashboard & Analytics
- **Real-time KPI Monitoring**: Track total profit, efficiency scores, delivery performance, and fuel costs
- **Interactive Charts**: Visualize delivery performance and fuel cost breakdowns using Recharts
- **Responsive Design**: Optimized for desktop and mobile devices

### Simulation Engine
- **Custom Business Rules**: Implements 6 proprietary GreenCart business rules
- **Dynamic Reallocation**: Experiment with staffing levels, schedules, and route assignments
- **Performance Optimization**: Calculate optimal delivery strategies based on driver fatigue, traffic conditions, and order values

### Management System
- **Driver Management**: Full CRUD operations for driver profiles and work schedules
- **Route Management**: Manage delivery routes with traffic level considerations
- **Order Management**: Track and manage delivery orders with real-time status updates
- **Simulation History**: View past simulation results and performance trends

### Security & Authentication
- **JWT-based Authentication**: Secure session management with bcrypt password hashing
- **Role-based Access Control**: Manager and admin role permissions
- **Protected API Routes**: Middleware-based route protection

## 🛠 Tech Stack

### Frontend
- **Next.js 14** with App Router
- **React 19** with JavaScript/JSX
- **Tailwind CSS v4** for styling
- **shadcn/ui** component library
- **Recharts** for data visualization
- **Lucide React** for icons

### Backend
- **Next.js API Routes** with JavaScript
- **bcryptjs** for password hashing
- **Custom simulation engine** with business logic
- **Mock database** (production-ready for MongoDB/PostgreSQL)

### Development & Testing
- **Jest** for unit testing
- **React Testing Library** for component testing
- **ESLint** for code quality

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn package manager
- **VS Code** (recommended IDE)

### VS Code Setup (Recommended)

1. **Install VS Code Extensions**:
   \`\`\`
   - ES7+ React/Redux/React-Native snippets
   - Auto Rename Tag
   - Bracket Pair Colorizer 2
   - ESLint
   - Prettier - Code formatter
   - Tailwind CSS IntelliSense
   - JavaScript (ES6) code snippets
   - GitLens
   - Thunder Client (for API testing)
   \`\`\`

2. **VS Code Settings** (`.vscode/settings.json`):
   \`\`\`json
   {
     "editor.formatOnSave": true,
     "editor.defaultFormatter": "esbenp.prettier-vscode",
     "editor.codeActionsOnSave": {
       "source.fixAll.eslint": true
     },
     "emmet.includeLanguages": {
       "javascript": "javascriptreact"
     },
     "tailwindCSS.includeLanguages": {
       "javascript": "javascript",
       "html": "HTML"
     }
   }
   \`\`\`

### Installation

1. **Clone the repository**
   \`\`\`bash
   git clone <repository-url>
   cd greencart-logistics
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   # or
   yarn install
   \`\`\`

3. **Start the development server**
   \`\`\`bash
   npm run dev
   # or
   yarn dev
   \`\`\`

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Demo Accounts
- **Manager**: `manager@greencart.com` / `manager123`
- **Admin**: `admin@greencart.com` / `admin123`

## 🧪 Testing

Run the test suite:
\`\`\`bash
npm run test
# or
yarn test
\`\`\`

Run tests in watch mode:
\`\`\`bash
npm run test:watch
# or
yarn test:watch
\`\`\`

## 📊 Business Rules

The simulation engine implements these custom GreenCart business rules:

1. **Late Delivery Penalty**: ₹50 penalty if delivery exceeds base time + 10 minutes
2. **Driver Fatigue Rule**: 30% speed decrease if driver works >8 hours
3. **High-Value Bonus**: 10% bonus for orders >₹1000 delivered on time
4. **Fuel Cost Calculation**: ₹5/km base + ₹2/km surcharge for high traffic
5. **Overall Profit**: Order value + bonuses - penalties - fuel costs
6. **Efficiency Score**: (On-time deliveries / Total deliveries) × 100

## 🏗 Project Structure

\`\`\`
├── app/                    # Next.js app directory
│   ├── api/               # API routes (JavaScript)
│   ├── login/             # Login page
│   ├── globals.css        # Global styles
│   ├── layout.jsx         # Root layout
│   └── page.jsx           # Home page
├── components/            # React components (JSX)
│   ├── ui/               # shadcn/ui components
│   ├── dashboard.jsx     # Main dashboard
│   ├── simulation-panel.jsx
│   └── management-tabs.jsx
├── lib/                   # Utility libraries (JavaScript)
│   ├── auth.js           # Authentication logic
│   ├── database.js       # Database operations
│   ├── simulation-engine.js
│   └── utils.js          # Utility functions
├── hooks/                 # Custom React hooks (JSX)
├── __tests__/            # Test files
└── middleware.js         # Next.js middleware
\`\`\`

## 🔧 Environment Variables

Create a `.env.local` file in the root directory:

\`\`\`env
# Authentication
NEXTAUTH_SECRET=your-secret-key
NEXTAUTH_URL=http://localhost:3000

# Database (for production)
DATABASE_URL=your-database-connection-string

# Optional: Analytics
VERCEL_ANALYTICS_ID=your-analytics-id
\`\`\`

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy with automatic builds

### Manual Deployment
\`\`\`bash
npm run build
npm start
\`\`\`

## 📈 API Documentation

### Authentication Endpoints
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout  
- `GET /api/auth/me` - Get current user

### Data Management Endpoints
- `GET/POST /api/drivers` - Driver operations
- `GET/POST /api/routes` - Route operations
- `GET/POST /api/orders` - Order operations
- `PUT/DELETE /api/{resource}/{id}` - Update/delete operations

### Simulation Endpoints
- `POST /api/simulation` - Run delivery simulation
- `GET /api/simulation/history` - Get simulation history
- `GET /api/kpi` - Get current KPI data

## 💻 Development Tips

### Running in VS Code
1. Open the project folder in VS Code
2. Install recommended extensions when prompted
3. Use `Ctrl+Shift+P` (Windows/Linux) or `Cmd+Shift+P` (Mac) to open command palette
4. Run "Tasks: Run Task" → "npm: dev" to start the development server
5. Use the integrated terminal (`Ctrl+`` `) for running commands

### Debugging
- Use `console.log()` for debugging JavaScript code
- Install React Developer Tools browser extension
- Use VS Code's built-in debugger for Node.js API routes

### Code Formatting
- Files will auto-format on save if Prettier is configured
- Run `npm run lint` to check for code issues
- Use `Ctrl+Shift+I` (Windows/Linux) or `Cmd+Shift+I` (Mac) to format current file

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- Icons from [Lucide](https://lucide.dev/)
- Charts powered by [Recharts](https://recharts.org/)

---

**GreenCart Logistics** - Optimizing eco-friendly delivery operations through intelligent simulation and data-driven insights.
