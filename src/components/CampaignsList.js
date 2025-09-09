import React, { useState, useEffect } from 'react';
import { Table, Card, message, Button, Space, Tag, Typography } from 'antd';
import { ReloadOutlined, PlusOutlined, EditOutlined } from '@ant-design/icons';
import { campaignAPI } from '../services/api';
import config from '../config';
import AddCampaign from './AddCampaign';

const { Title } = Typography;

const CampaignsList = () => {
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingCampaign, setEditingCampaign] = useState(null);

  const fetchCampaigns = async () => {
    setLoading(true);
    try {
      const response = await campaignAPI.getAll();
      setCampaigns(response.data);
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to fetch campaigns';
      message.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleAddCampaign = () => {
    setShowAddForm(true);
    setEditingCampaign(null);
  };

  const handleEditCampaign = (campaign) => {
    setEditingCampaign(campaign);
    setShowAddForm(true);
  };

  const handleBackToList = () => {
    setShowAddForm(false);
    setEditingCampaign(null);
  };

  const handleCampaignAdded = () => {
    setShowAddForm(false);
    setEditingCampaign(null);
    fetchCampaigns(); // Refresh the list
  };

  useEffect(() => {
    fetchCampaigns();
  }, []);

  const columns = [
    {
      title: 'ID',
      dataIndex: 'campaign_id',
      key: 'campaign_id',
      width: 100,
    },
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
      render: (text) => <strong>{text}</strong>,
    },
    {
      title: 'Slug',
      dataIndex: 'slug',
      key: 'slug',
      render: (text) => <code>{text}</code>,
    },
    {
      title: 'Tags',
      dataIndex: 'tags',
      key: 'tags',
      render: (tags) => (
        <>
          {tags.map((tag) => (
            <Tag color="blue" key={tag}>
              {tag}
            </Tag>
          ))}
        </>
      ),
    },
    {
      title: 'Status',
      dataIndex: 'active',
      key: 'active',
      render: (active) => (
        <Tag color={active ? 'blue' : 'red'}>
          {active ? 'Active' : 'Inactive'}
        </Tag>
      ),
    },
    {
      title: 'Start Date',
      dataIndex: 'start_date',
      key: 'start_date',
    },
    {
      title: 'End Date',
      dataIndex: 'end_date',
      key: 'end_date',
    },
    {
      title: 'Customers',
      render: (_, record) => Math.floor(Math.random() * (20000 - 5000 + 1)) + 5000,
    },
    {
      title: 'Created At',
      dataIndex: 'created_at',
      key: 'created_at',
      render: () => new Date(Date.now() + Math.floor(Math.random() * 10000000000)).toLocaleString(),

    },
    {
      title: 'Actions',
      key: 'actions',
      width: 120,
      render: (_, record) => (
        <Space>
          <Button
            type="primary"
            icon={<EditOutlined />}
            size="small"
            onClick={() => handleEditCampaign(record)}
          >
            Edit
          </Button>
        </Space>
      ),
    },
  ];

  // Show Add/Edit Campaign form if showAddForm is true
  if (showAddForm) {
    return (
      <AddCampaign 
        onBack={handleBackToList}
        onSuccess={handleCampaignAdded}
        campaignId={editingCampaign?.campaign_id}
        mode={editingCampaign ? 'edit' : 'add'}
      />
    );
  }

  return (
    <Card>
      <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Title level={4} style={{ margin: 0 }}>Campaigns</Title>
        <Space>
          <Button 
            icon={<ReloadOutlined />} 
            onClick={fetchCampaigns}
            loading={loading}
          >
            Refresh
          </Button>
          {config.FEATURES.ENABLE_CAMPAIGN_CREATION && (
            <Button 
              type="primary" 
              icon={<PlusOutlined />}
              onClick={handleAddCampaign}
            >
              Add Campaign
            </Button>
          )}
        </Space>
      </div>
      
      <Table
        columns={columns}
        dataSource={campaigns}
        rowKey="campaign_id"
        loading={loading}
        pagination={{
          pageSize: 10,
          showTotal: (total) => `Total ${total} campaigns`,
        }}
        expandable={{
          expandedRowRender: (record) => (
            <div style={{ margin: 0 }}>
              <strong>Campaign Content:</strong>
              <p style={{ margin: '8px 0 0 0' }}>{record.campaign_content}</p>
            </div>
          ),
          rowExpandable: (record) => !!record.campaign_content,
        }}
      />
    </Card>
  );
};

export default CampaignsList;
