// Environment configuration
const config = {
  // API Configuration
  API_BASE_URL: process.env.REACT_APP_API_ENDPOINT || 'http://localhost:3000',
  
  // App Configuration
  APP_NAME: process.env.REACT_APP_APP_NAME || 'Campaign Management',
  APP_VERSION: process.env.REACT_APP_VERSION || '1.0.0',
  
  // Other Configuration
  PORT: process.env.PORT || 3001,
  NODE_ENV: process.env.NODE_ENV || 'development',
  
  // Feature Flags
  FEATURES: {
    ENABLE_REGISTRATION: process.env.REACT_APP_ENABLE_REGISTRATION === 'true',
    ENABLE_CAMPAIGN_CREATION: process.env.REACT_APP_ENABLE_CAMPAIGN_CREATION !== 'false',
  }
};

export default config;
