# Campaign Management System - Frontend

A modern React-based frontend application for managing marketing campaigns with a beautiful ice blue glass morphism design. This application provides a complete user interface for campaign management including authentication, CRUD operations, and an elegant dashboard.

## 🚀 Features

- **🔐 Authentication System**: Secure login with JWT token-based authentication
- **📊 Dashboard**: Comprehensive overview with campaign statistics and navigation
- **📝 Campaign Management**: Full CRUD operations for campaigns
  - Create new campaigns with rich content editor
  - View campaigns in a responsive list with search and filter
  - Edit existing campaigns with form pre-population
  - Delete campaigns with confirmation
- **🎨 Ice Blue Glass Morphism Theme**: Modern UI with frosted glass effects, backdrop blur, and gradient animations
- **📱 Responsive Design**: Mobile-friendly layout with Ant Design components
- **🌐 Environment Configuration**: Support for multiple deployment environments

## 🛠️ Tech Stack

- **Frontend Framework**: React 19.1.1
- **UI Library**: Ant Design 5.27.3
- **HTTP Client**: Axios 1.11.0
- **Date Management**: Day.js 1.11.18
- **Styling**: CSS3 with glass morphism effects, backdrop blur, and gradient animations
- **Build Tool**: Create React App 5.0.1

## 🎨 Design Features

- **Ice Blue Color Palette**: Professional ice blue theme (#67e8f9, #22d3ee, #0891b2)
- **Glass Morphism Effects**: Frosted glass components with backdrop blur
- **Gradient Animations**: Smooth color transitions and hover effects
- **Responsive Layout**: Sidebar navigation with collapsible mobile menu
- **Modern Typography**: Custom gradient text effects and professional spacing

## 📋 Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager
- Backend API server running (see ../api directory)

## 🚀 Getting Started

### 1. Clone and Install Dependencies

```bash
cd frontend
npm install
```

### 2. Environment Configuration

Create a `.env` file in the frontend directory:

```env
REACT_APP_API_ENDPOINT=http://localhost:3001
REACT_APP_APP_NAME=Campaign Management
```

### 3. Start Development Server

```bash
npm start
```

The application will open at [http://localhost:3000](http://localhost:3000)

## 🔧 Available Scripts

### Development
- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner in interactive watch mode

### Production Builds
- `npm run build` - Builds the app for production
- `npm run build:prod` - Production build with production API endpoint
- `npm run build:staging` - Staging build with staging API endpoint

### Environment-Specific Development
- `npm run start:prod` - Start with production API endpoint
- `npm run start:staging` - Start with staging API endpoint

## 📁 Project Structure

```
src/
├── components/           # React components
│   ├── Login.js         # Authentication component
│   ├── Dashboard.js     # Main dashboard layout
│   ├── CampaignsList.js # Campaign listing and management
│   └── AddCampaign.js   # Campaign creation and editing
├── services/            # API services
│   └── api.js          # Axios configuration and API calls
├── config/             # Configuration files
│   └── index.js        # Environment configuration
├── App.js              # Main app component with theme configuration
├── App.css             # Ice blue glass morphism styles
├── index.css           # Global styles and gradients
└── index.js            # Application entry point
```

## 🔑 Authentication

The application uses JWT token-based authentication:

1. **Login**: Navigate to login page and enter credentials
2. **Token Storage**: JWT tokens are stored in localStorage
3. **Auto-redirect**: Unauthenticated users are redirected to login
4. **Token Refresh**: Automatic token validation and refresh

## 📊 Campaign Features

### Campaign List
- View all campaigns in a responsive table
- Search campaigns by name or description
- Filter by campaign status
- Quick actions for edit and delete
- Pagination for large datasets

### Add/Edit Campaign
- Rich form with validation
- Campaign content editor
- Start and end date selection
- Status management (Active, Inactive, Completed)
- Form pre-population for editing

### Campaign Data Structure
```javascript
{
  id: "unique-id",
  name: "Campaign Name",
  description: "Campaign Description",
  campaign_content: "Rich campaign content",
  start_date: "2024-01-01",
  end_date: "2024-01-31",
  status: "Active"
}
```

## 🎨 Theme Customization

The application features a comprehensive ice blue theme with:

- **Primary Colors**: Ice blue palette with professional gradients
- **Glass Morphism**: Frosted glass effects with backdrop blur
- **Animations**: Smooth transitions and hover effects
- **Component Theming**: Consistent styling across all Ant Design components

## 🌐 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `REACT_APP_API_ENDPOINT` | Backend API URL | `http://localhost:3001` |
| `REACT_APP_APP_NAME` | Application name | `Campaign Management` |

## 🚀 Deployment

### Development
```bash
npm start
```

### Production
```bash
npm run build:prod
# Deploy the build/ directory to your web server
```

### Staging
```bash
npm run build:staging
# Deploy to staging environment
```

## 🛠️ Development Notes

- **API Integration**: All API calls are handled through the services layer
- **Error Handling**: Comprehensive error handling with user-friendly messages
- **Responsive Design**: Mobile-first approach with breakpoint considerations
- **Performance**: Optimized builds with code splitting and lazy loading
- **Accessibility**: ARIA labels and keyboard navigation support

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Contributing

1. Follow the existing code style and component structure
2. Ensure responsive design compatibility
3. Test across different browsers and devices
4. Maintain the ice blue theme consistency

## 📄 License

This project is part of a campaign management system demonstration.
