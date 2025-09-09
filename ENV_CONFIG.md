# Frontend Environment Configuration

This document explains how to use environment variables in the React frontend application.

## Environment Variables

The application uses the following environment variables:

### Required Variables

- `REACT_APP_API_ENDPOINT` - The base URL for the API server
  - Development: `http://localhost:3000`
  - Production: `https://api.yourproductiondomain.com`

### Optional Variables

- `PORT` - The port number for the development server (default: 3001)
- `REACT_APP_APP_NAME` - The application name displayed in the UI (default: "Campaign Management")
- `REACT_APP_VERSION` - The application version displayed in the UI (default: "1.0.0")

### Feature Flags

- `REACT_APP_ENABLE_REGISTRATION` - Enable user registration feature (default: false)
- `REACT_APP_ENABLE_CAMPAIGN_CREATION` - Enable campaign creation feature (default: true)

## Configuration Files

### `.env` File

Create a `.env` file in the root of the frontend directory with your environment-specific values:

```env
PORT=3001
REACT_APP_API_ENDPOINT=http://localhost:3000
REACT_APP_APP_NAME=Campaign Management
REACT_APP_VERSION=1.0.0
REACT_APP_ENABLE_REGISTRATION=false
REACT_APP_ENABLE_CAMPAIGN_CREATION=true
```

### Config Module

The application uses a centralized config module located at `src/config/index.js` that reads environment variables and provides default values.

## Usage Examples

### Development

```bash
# Start with default settings
npm start

# Start with different API endpoint
REACT_APP_API_ENDPOINT=http://localhost:8000 npm start
```

### Production Builds

```bash
# Build for production
npm run build:prod

# Build for staging
npm run build:staging

# Build with custom API endpoint
REACT_APP_API_ENDPOINT=https://api.customdomain.com npm run build
```

### Environment-Specific Scripts

The package.json includes pre-configured scripts for different environments:

- `npm start` - Development with local API
- `npm run start:prod` - Development with production API
- `npm run start:staging` - Development with staging API
- `npm run build:prod` - Production build
- `npm run build:staging` - Staging build

## Security Notes

1. Only variables prefixed with `REACT_APP_` are accessible in the browser
2. Never store sensitive information like API keys in React environment variables
3. Environment variables are embedded into the build at build time
4. Use server-side configuration for sensitive settings

## Testing Different Configurations

To test the application with different configurations:

1. Copy `.env` to `.env.local` for local overrides
2. Modify the values in `.env.local`
3. Restart the development server
4. The changes will be reflected in the application

## Troubleshooting

If environment variables are not working:

1. Ensure variable names start with `REACT_APP_`
2. Restart the development server after changing `.env`
3. Check that the `.env` file is in the correct location (frontend root)
4. Verify the syntax in the `.env` file (no spaces around `=`)
