import React, { useState } from 'react';
import { Card, Row, Col, Form, Input, Switch, Select, Slider, Button, message, Avatar, Divider } from 'antd';
import { UserOutlined, LockOutlined, BellOutlined, EyeOutlined, EyeInvisibleOutlined } from '@ant-design/icons';

const { Option } = Select;

const Settings = () => {
  const [form] = Form.useForm();
  const [darkMode, setDarkMode] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [passwordVisible, setPasswordVisible] = useState(false);

  // Sample user data
  const user = {
    name: 'Alice Johnson',
    email: 'alice@example.com',
    avatar: 'https://zos.alipayobjects.com/rmsportal/ODTLcjxAfvqbxHnVXCYX.png',
    theme: 'light',
    language: 'en',
    privacyLevel: 70,
  };

  const onFinish = (values) => {
    console.log('Updated settings:', values);
    message.success('Settings updated successfully!');
  };

  const handleThemeChange = (checked) => {
    setDarkMode(checked);
    // In a real app, you'd update the theme here
    message.info(`Theme changed to ${checked ? 'dark' : 'light'} mode.`);
  };

  const handleNotificationChange = (checked) => {
    setNotificationsEnabled(checked);
    message.info(`Notifications ${checked ? 'enabled' : 'disabled'}.`);
  };

  return (
    <div className={`settings-page ${darkMode ? 'dark-theme' : ''}`}>
      <Row gutter={24} justify="center">
        <Col span={20}>
          <Card title={<h2 style={{ margin: 0 }}>User Settings</h2>}>
            <Row gutter={24}>
              <Col span={8}>
                <div style={{ textAlign: 'center', marginBottom: 24 }}>
                  <Avatar size={120} src={user.avatar} icon={<UserOutlined />} />
                  <h3 style={{ marginTop: 16 }}>{user.name}</h3>
                  <p>{user.email}</p>
                </div>
                <Card title="Preferences">
                  <div style={{ marginBottom: 16 }}>
                    <span>Dark Mode </span>
                    <Switch 
                      checked={darkMode} 
                      onChange={handleThemeChange} 
                      style={{ float: 'right' }}
                    />
                  </div>
                  <div>
                    <span>Notifications </span>
                    <Switch 
                      checked={notificationsEnabled} 
                      onChange={handleNotificationChange} 
                      style={{ float: 'right' }}
                    />
                  </div>
                </Card>
              </Col>
              <Col span={16}>
                <Form
                  form={form}
                  layout="vertical"
                  onFinish={onFinish}
                  initialValues={{
                    name: user.name,
                    email: user.email,
                    language: user.language,
                    privacyLevel: user.privacyLevel,
                  }}
                >
                  <Form.Item
                    name="name"
                    label="Name"
                    rules={[{ required: true, message: 'Please input your name!' }]}
                  >
                    <Input prefix={<UserOutlined />} placeholder="Name" />
                  </Form.Item>
                  
                  <Form.Item
                    name="email"
                    label="Email"
                    rules={[
                      { required: true, message: 'Please input your email!' },
                      { type: 'email', message: 'Please enter a valid email!' },
                    ]}
                  >
                    <Input prefix={<UserOutlined />} placeholder="Email" />
                  </Form.Item>
                  
                  <Form.Item
                    name="password"
                    label="Change Password"
                    rules={[{ min: 6, message: 'Password must be at least 6 characters!' }]}
                  >
                    <Input.Password 
                      prefix={<LockOutlined />}
                      placeholder="New Password"
                      iconRender={visible => (visible ? <EyeOutlined /> : <EyeInvisibleOutlined />)}
                    />
                  </Form.Item>
                  
                  <Form.Item name="language" label="Language">
                    <Select placeholder="Select language">
                      <Option value="en">English</Option>
                      <Option value="fr">Français</Option>
                      <Option value="es">Español</Option>
                      <Option value="de">Deutsch</Option>
                    </Select>
                  </Form.Item>
                  
                  <Form.Item 
                    name="privacyLevel" 
                    label={
                      <span>
                        Privacy Level 
                        <Divider type="vertical" />
                        <BellOutlined /> {form.getFieldValue('privacyLevel')}%
                      </span>
                    }
                  >
                    <Slider 
                      marks={{ 0: 'Public', 50: 'Friends', 100: 'Private' }}
                      step={10}
                    />
                  </Form.Item>
                  
                  <Form.Item>
                    <Button type="primary" htmlType="submit" size="large" block>
                      Save Changes
                    </Button>
                  </Form.Item>
                </Form>
              </Col>
            </Row>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Settings;