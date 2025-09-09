import React, { useState } from 'react';
import { Layout, Menu, Button, Typography, Space, Avatar, Dropdown, message } from 'antd';
import { UserOutlined, LogoutOutlined, ProjectOutlined } from '@ant-design/icons';
import CampaignsList from './CampaignsList';
import config from '../config';

const { Header, Sider, Content } = Layout;
const { Title } = Typography;

const Dashboard = ({ user, onLogout }) => {
  const [selectedKey, setSelectedKey] = useState('1');
  const [collapsed, setCollapsed] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    message.success('Logged out successfully');
    onLogout();
  };

  const userMenuItems = [
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: 'Logout',
      onClick: handleLogout,
    },
  ];

  const menuItems = [
    {
      key: '1',
      icon: <ProjectOutlined />,
      label: 'Campaigns',
    },
  ];

  const renderContent = () => {
    switch (selectedKey) {
      case '1':
        return <CampaignsList />;
      default:
        return <CampaignsList />;
    }
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider 
        collapsible 
        collapsed={collapsed} 
        onCollapse={setCollapsed}
        style={{
          background: 'rgba(255, 255, 255, 0.8)',
          backdropFilter: 'blur(20px)',
          borderRight: '1px solid rgba(165, 243, 252, 0.5)',
          boxShadow: '4px 0 6px rgba(103, 232, 249, 0.1)'
        }}
      >
        <div style={{ 
          padding: '16px', 
          textAlign: 'center', 
          color: '#164e63',
          borderBottom: '1px solid rgba(165, 243, 252, 0.3)',
          background: 'rgba(240, 253, 255, 0.6)',
          backdropFilter: 'blur(10px)'
        }}>
          {!collapsed ? (
            <Title level={4} style={{ 
              color: '#164e63', 
              margin: 0,
              background: 'linear-gradient(135deg, #67e8f9 0%, #22d3ee 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              {config.APP_NAME}
            </Title>
          ) : (
            <Title level={4} style={{ 
              color: '#164e63', 
              margin: 0,
              background: 'linear-gradient(135deg, #67e8f9 0%, #22d3ee 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              CM
            </Title>
          )}
        </div>
        <Menu
          theme="light"
          selectedKeys={[selectedKey]}
          mode="inline"
          items={menuItems}
          onSelect={({ key }) => setSelectedKey(key)}
          style={{
            background: 'transparent',
            border: 'none'
          }}
        />
      </Sider>
      <Layout>
        <Header style={{ 
          padding: '0 24px', 
          background: '#fff', 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
        }}>
          <Title level={4} style={{ margin: 0 }}>
            {menuItems.find(item => item.key === selectedKey)?.label || 'Dashboard'}
          </Title>
          <Space>
            <span style={{ fontSize: '12px', color: '#666' }}>v{config.APP_VERSION}</span>
            <span>Welcome, {user?.name || user?.email}</span>
            <Dropdown menu={{ items: userMenuItems }} placement="bottomRight">
              <Button 
                type="text" 
                icon={<Avatar size="small" icon={<UserOutlined />} />}
              />
            </Dropdown>
          </Space>
        </Header>
        <Content style={{ 
          margin: '24px', 
          padding: '24px', 
          background: '#fff',
          borderRadius: '8px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
        }}>
          {renderContent()}
        </Content>
      </Layout>
    </Layout>
  );
};

export default Dashboard;
