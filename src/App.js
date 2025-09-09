import React, { useState, useEffect } from 'react';
import { ConfigProvider } from 'antd';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import config from './config';
import './App.css';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Set document title
    document.title = config.APP_NAME;
    
    // Check if user is already logged in
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (token && userData) {
      setIsAuthenticated(true);
      setUser(JSON.parse(userData));
    }
    
    setLoading(false);
  }, []);

  const handleLoginSuccess = (loginData) => {
    setIsAuthenticated(true);
    setUser(loginData.user);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUser(null);
  };

  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh' 
      }}>
        Loading...
      </div>
    );
  }

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#67e8f9', // Ice blue primary
          colorSuccess: '#67e8f9', // Ice blue for success
          colorInfo: '#22d3ee', // Bright cyan for info elements
          colorLink: '#0891b2', // Darker cyan for links
          colorBgContainer: '#f0fdff', // Very light ice blue-tinted white
          colorBgLayout: '#ecfeff', // Light ice blue background
          colorBorder: '#a5f3fc', // Light ice blue border
          colorBorderSecondary: '#cffafe', // Even lighter borders
          colorText: '#164e63', // Dark ice blue text
          colorTextSecondary: '#0e7490', // Medium ice blue for secondary text
          fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
        },
        components: {
          Layout: {
            headerBg: 'rgba(255, 255, 255, 0.9)', // Semi-transparent white header
            bodyBg: '#ecfeff', // Light ice blue body
            siderBg: 'rgba(255, 255, 255, 0.8)', // Semi-transparent white ice sidebar
            colorText: '#164e63',
          },
          Button: {
            colorPrimary: '#67e8f9', // Ice blue primary button
            colorPrimaryHover: '#22d3ee', // Brighter cyan on hover
            colorPrimaryActive: '#0891b2', // Darker cyan when active
            borderRadius: 8,
            fontWeight: 500,
          },
          Card: {
            colorBgContainer: 'rgba(255, 255, 255, 0.8)', // Semi-transparent white card background
            borderRadiusLG: 12,
            boxShadowTertiary: '0 4px 6px -1px rgba(103, 232, 249, 0.1), 0 2px 4px -1px rgba(103, 232, 249, 0.06)',
          },
          Table: {
            headerBg: '#f0fdff', // Very light ice blue table header
            colorBgContainer: 'rgba(255, 255, 255, 0.9)',
            borderColor: '#cffafe',
          },
          Menu: {
            itemBg: 'transparent', // Transparent menu background
            itemSelectedBg: 'rgba(207, 250, 254, 0.7)', // Light ice blue selected item
            itemHoverBg: 'rgba(240, 253, 255, 0.6)', // Very light ice blue hover
            colorText: '#164e63',
            itemSelectedColor: '#0e7490',
            itemHoverColor: '#164e63',
          },
          Input: {
            colorBorder: '#a5f3fc',
            colorBorderHover: '#67e8f9',
            borderRadius: 8,
          },
          Form: {
            labelColor: '#0e7490',
            labelFontSize: 14,
            labelFontWeight: 500,
          }
        }
      }}
    >
      <div className="App">
        {isAuthenticated ? (
          <Dashboard user={user} onLogout={handleLogout} />
        ) : (
          <Login onLoginSuccess={handleLoginSuccess} />
        )}
      </div>
    </ConfigProvider>
  );
}

export default App;
