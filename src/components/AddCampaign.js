import React, { useState, useEffect } from 'react';
import { 
  Form, 
  Input, 
  Button, 
  Card, 
  message, 
  Space, 
  Typography, 
  Switch, 
  DatePicker, 
  Tag,
    Select,
    Spin,
} from 'antd';
import { ArrowLeftOutlined, SaveOutlined } from '@ant-design/icons';
import { campaignAPI } from '../services/api';
import dayjs from 'dayjs';

const { Title, Text } = Typography;
const { TextArea } = Input;
const { RangePicker } = DatePicker;

const AddCampaign = ({ onBack, onSuccess, campaignId = null, mode = 'add' }) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(false);
  const [tags, setTags] = useState([]);
  const [inputTag, setInputTag] = useState('');

  const isEditMode = mode === 'edit' && campaignId;

  // Load campaign data for editing
  useEffect(() => {
    if (isEditMode) {
      loadCampaignData();
    }
  }, [campaignId, isEditMode]);

  const loadCampaignData = async () => {
    setInitialLoading(true);
    try {
      const response = await campaignAPI.getById(campaignId);
      const campaign = response.data;
      
      // Set tags state
      setTags(campaign.tags || []);
      
      // Set form values
      form.setFieldsValue({
        name: campaign.name,
        slug: campaign.slug,
        tags: campaign.tags,
        customer_segment_id: campaign.customer_segment_id,
        active: campaign.active,
        dateRange: [
          dayjs(campaign.start_date),
          dayjs(campaign.end_date)
        ],
        campaign_content: campaign.campaign_content,
      });
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to load campaign data';
      message.error(errorMessage);
    } finally {
      setInitialLoading(false);
    }
  };

  const handleAddTag = () => {
    if (inputTag && !tags.includes(inputTag)) {
      const newTags = [...tags, inputTag];
      setTags(newTags);
      form.setFieldsValue({ tags: newTags });
      setInputTag('');
    }
  };

  const handleRemoveTag = (removedTag) => {
    const newTags = tags.filter(tag => tag !== removedTag);
    setTags(newTags);
    form.setFieldsValue({ tags: newTags });
  };

  const generateSlug = (name) => {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  };

  const onFinish = async (values) => {
    setLoading(true);
    try {
      // Format the data for API
      const campaignData = {
        name: values.name,
        slug: values.slug || generateSlug(values.name),
        tags: tags,
        customer_segment_id: values.customer_segment_id,
        active: values.active !== undefined ? values.active : true,
        start_date: values.dateRange[0].format('YYYY-MM-DD'),
        end_date: values.dateRange[1].format('YYYY-MM-DD'),
        campaign_content: values.campaign_content,
      };

      if (isEditMode) {
        await campaignAPI.update(campaignId, campaignData);
        message.success('Campaign updated successfully!');
      } else {
        await campaignAPI.create(campaignData);
        message.success('Campaign created successfully!');
        form.resetFields();
        setTags([]);
      }
      
      if (onSuccess) {
        onSuccess();
      }
    } catch (error) {
      const errorMessage = error.response?.data?.message || `Failed to ${isEditMode ? 'update' : 'create'} campaign`;
      message.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const onNameChange = (e) => {
    const name = e.target.value;
    const slug = generateSlug(name);
    form.setFieldsValue({ slug });
  };

  return (
    <Card>
      {initialLoading ? (
        <div style={{ textAlign: 'center', padding: '50px' }}>
          <Spin size="large" />
          <div style={{ marginTop: 16 }}>Loading campaign data...</div>
        </div>
      ) : (
        <>
          <div style={{ marginBottom: 24 }}>
            <Space>
              <Button 
                icon={<ArrowLeftOutlined />} 
                onClick={onBack}
              >
                Back to Campaigns
              </Button>
            </Space>
            <Title level={3} style={{ margin: '16px 0 0 0' }}>
              {isEditMode ? 'Edit Campaign' : 'Add New Campaign'}
            </Title>
            <Text type="secondary">
              {isEditMode ? 'Update campaign details' : 'Create a new marketing campaign'}
            </Text>
          </div>

      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        initialValues={{
          active: true,
          customer_segment_id: 1,
        }}
      >
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
          <div>
            <Form.Item
              label="Campaign Name"
              name="name"
              rules={[
                { required: true, message: 'Please enter campaign name!' },
                { min: 3, message: 'Campaign name must be at least 3 characters!' }
              ]}
            >
              <Input 
                placeholder="Enter campaign name"
                onChange={onNameChange}
              />
            </Form.Item>

            <Form.Item
              label="Slug"
              name="slug"
              rules={[
                { required: true, message: 'Please enter slug!' },
                { pattern: /^[a-z0-9-]+$/, message: 'Slug can only contain lowercase letters, numbers, and hyphens!' }
              ]}
            >
              <Input placeholder="campaign-slug" />
            </Form.Item>

            <Form.Item
              label="Tags"
              name="tags"
            >
              <div>
                <Space style={{ marginBottom: 8 }}>
                  <Input
                    placeholder="Add tag"
                    value={inputTag}
                    onChange={(e) => setInputTag(e.target.value)}
                    onPressEnter={handleAddTag}
                    style={{ width: 200 }}
                  />
                  <Button onClick={handleAddTag}>Add Tag</Button>
                </Space>
                <div>
                  {tags.map((tag) => (
                    <Tag
                      key={tag}
                      closable
                      onClose={() => handleRemoveTag(tag)}
                      style={{ marginBottom: 4 }}
                    >
                      {tag}
                    </Tag>
                  ))}
                </div>
              </div>
            </Form.Item>

            <Form.Item
              label="Customer Segment ID"
              name="customer_segment_id"
              rules={[{ required: true, message: 'Please select customer segment!' }]}
            >
              <Select style={{ width: '100%' }}>
                <Select.Option value={1}>Marketing Campaign 1</Select.Option>
                <Select.Option value={2}>Marketing Campaign 2</Select.Option>
                <Select.Option value={3}>Marketing Campaign 3</Select.Option>
              </Select>
            </Form.Item>
          </div>

          <div>
            <Form.Item
              label="Campaign Dates"
              name="dateRange"
              rules={[{ required: true, message: 'Please select campaign dates!' }]}
            >
              <RangePicker 
                style={{ width: '100%' }}
                disabledDate={(current) => current && current < dayjs().startOf('day')}
              />
            </Form.Item>

            <Form.Item
              label="Status"
              name="active"
              valuePropName="checked"
            >
              <Switch 
                checkedChildren="Active" 
                unCheckedChildren="Inactive" 
              />
            </Form.Item>

            <Form.Item
              label="Campaign Content"
              name="campaign_content"
              rules={[
                { required: true, message: 'Please enter campaign content!' },
                { min: 10, message: 'Campaign content must be at least 10 characters!' }
              ]}
            >
              <TextArea 
                rows={6}
                placeholder="Describe your campaign content, objectives, and key messages..."
              />
            </Form.Item>
          </div>
        </div>

        <Form.Item style={{ marginTop: 24 }}>
          <Space>
            <Button 
              type="primary" 
              htmlType="submit" 
              loading={loading}
              icon={<SaveOutlined />}
              size="large"
            >
              {isEditMode ? 'Update Campaign' : 'Create Campaign'}
            </Button>
            <Button onClick={onBack} size="large">
              Cancel
            </Button>
          </Space>
        </Form.Item>
      </Form>
        </>
      )}
    </Card>
  );
};

export default AddCampaign;
