
import React, { useState, useEffect } from 'react';
import { Card, Row, Col, Typography, Progress, Statistic, Divider } from 'antd';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area } from 'recharts';
import { CloudUploadOutlined, BulbOutlined, DashboardOutlined, RiseOutlined, InfoCircleOutlined } from '@ant-design/icons';
import { useSocket } from '../services/socketService';

const { Title, Text } = Typography;

const Dashboard = () => {
  const [currentUsage, setCurrentUsage] = useState(0);
  const [currentCost, setCurrentCost] = useState(0);
  const [usageData, setUsageData] = useState([]);
  const [monthlyUsage, setMonthlyUsage] = useState(0);
  const [peakUsage, setPeakUsage] = useState(0);

  useSocket('usageUpdate', (data) => {
    setCurrentUsage(data.current.toFixed(1));
    setCurrentCost(data.cost);
    setUsageData(prev => [...prev.slice(-50), data]);
    setMonthlyUsage(prev => prev + data.current / 1000);
    setPeakUsage(Math.max(peakUsage, data.current));
  });

  const gradientOffset = () => {
    const dataMax = Math.max(...usageData.map((i) => i.current));
    const dataMin = Math.min(...usageData.map((i) => i.current));

    if (dataMax <= 0) {
      return 0;
    }
    if (dataMin >= 0) {
      return 1;
    }
    return dataMax / (dataMax - dataMin);
  };

  const off = gradientOffset();

  return (
    <div className="dashboard" style={{ 
      padding: '20px', 
      minHeight: '100vh',
      background: 'black'
    }}>
      <Row gutter={[16, 16]}>
        <Col xs={24} lg={8}>
          <Card hoverable style={{ 
            borderRadius: '15px', 
            boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white'
          }}>
            <DashboardOutlined style={{ fontSize: '48px', color: 'rgba(255, 255, 255, 0.8)' }} />
            <Statistic title={<Text style={{ color: 'rgba(255, 255, 255, 0.8)' }}>Current Usage</Text>} value={currentUsage} suffix="kW" valueStyle={{ color: 'white', fontSize: '2.5rem' }} />
            <Text style={{ color: 'rgba(255, 255, 255, 0.8)' }}>Estimated Cost: <Text strong style={{ color: 'white' }}>${currentCost}/hour</Text></Text>
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card hoverable style={{ 
            borderRadius: '15px', 
            boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
            background: 'linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, opacity: 0.1 }}>
              {[...Array(20)].map((_, i) => (
                <div key={i} style={{
                  position: 'absolute',
                  background: 'white',
                  borderRadius: '50%',
                  animation: `move-${i} ${10 + i * 5}s infinite`,
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                  width: `${10 + Math.random() * 20}px`,
                  height: `${10 + Math.random() * 20}px`,
                }}></div>
              ))}
            </div>
            <CloudUploadOutlined style={{ fontSize: '48px', color: 'rgba(0, 0, 0, 0.6)' }} />
            <Progress type="circle" percent={68} format={() => '68% Green'} strokeColor="#ffffff" trailColor="rgba(0, 0, 0, 0.1)" width={120} />
            <Title level={5} style={{ marginTop: '20px', color: 'rgba(0, 0, 0, 0.7)' }}>Energy from Renewables</Title>
            <Text style={{ color: 'rgba(0, 0, 0, 0.6)' }}><InfoCircleOutlined /> Helping reduce carbon footprint</Text>
          </Card>
        </Col>
        <Col xs={24} lg={8}>
        <Card hoverable style={{ 
    borderRadius: '15px', 
    boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
    background: 'linear-gradient(135deg, #1c2331 0%, #3498db 120%)',
    position: 'relative',
    overflow: 'hidden',
    color: 'white'  // Added to ensure text is visible on dark background
  }}>
            <div style={{ 
              position: 'absolute', 
              top: 0, left: 0, right: 0, bottom: 0, 
              background: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'100\' height=\'100\' viewBox=\'0 0 100 100\'%3E%3Cg fill-rule=\'evenodd\'%3E%3Cg fill=\'%239C92AC\' fill-opacity=\'0.12\'%3E%3Cpath opacity=\'.5\' d=\'M96 95h4v1h-4v4h-1v-4h-9v4h-1v-4h-9v4h-1v-4h-9v4h-1v-4h-9v4h-1v-4h-9v4h-1v-4h-9v4h-1v-4h-9v4h-1v-4h-9v4h-1v-4H0v-1h15v-9H0v-1h15v-9H0v-1h15v-9H0v-1h15v-9H0v-1h15v-9H0v-1h15v-9H0v-1h15v-9H0v-1h15v-9H0v-1h15V0h1v15h9V0h1v15h9V0h1v15h9V0h1v15h9V0h1v15h9V0h1v15h9V0h1v15h9V0h1v15h9V0h1v15h4v1h-4v9h4v1h-4v9h4v1h-4v9h4v1h-4v9h4v1h-4v9h4v1h-4v9h4v1h-4v9h4v1h-4v9zm-1 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-9-10h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm9-10v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-9-10h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm9-10v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-10 0v-9h-9v9h9zm-9-10h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9zm10 0h9v-9h-9v9z\'/%3E%3Cpath d=\'M6 5V0H5v5H0v1h5v94h1V6h94V5H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
              opacity: 0.4
            }}></div>
            <BulbOutlined style={{ fontSize: '58px', color: 'white' }} />
    <Statistic title="Monthly Usage" value={monthlyUsage.toFixed(3)} suffix="kWh" valueStyle={{ color: '#f1c40f', fontSize: '2.5rem' }} />
    <Text style={{ color: 'white' }}>Peak Usage: <Text strong style={{ color: 'white' }}>{peakUsage.toFixed(1)} kW</Text> <RiseOutlined style={{ color: '#e74c3c' }} /></Text>
  </Card>
</Col>
      </Row>

      <Row style={{ marginTop: '24px' }}>
        <Col span={24}>
          <Card title={<Title level={4}>Today's Energy Flow</Title>} style={{ 
            borderRadius: '15px', 
            boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
            background: 'linear-gradient(to right, #000046, #1CB5E0)',
            color: 'white'
          }}>
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={usageData}>
                <defs>
                  <linearGradient id="splitColor" x1="0" y1="0" x2="0" y2="1">
                    <stop offset={off} stopColor="#82ca9d" stopOpacity={1}/>
                    <stop offset={off} stopColor="#8884d8" stopOpacity={1}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="time" tickFormatter={(time) => new Date(time).toLocaleTimeString()} stroke="rgba(255, 255, 255, 0.6)" />
                <YAxis stroke="rgba(255, 255, 255, 0.6)" />
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
                <Tooltip labelFormatter={(label) => new Date(label).toLocaleTimeString()} formatter={(value) => `${value.toFixed(1)} kW`} contentStyle={{ background: 'rgba(0, 0, 0, 0.7)', border: 'none', borderRadius: '5px', color: 'white' }} />
                <Area type="monotone" dataKey="current" stroke="url(#splitColor)" fill="url(#splitColor)" fillOpacity={0.3} />
                <Line type="monotone" dataKey="current" stroke="url(#splitColor)" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
            <Divider style={{ borderColor: 'rgba(255, 255, 255, 0.2)' }} />
            <Text style={{ color: 'rgba(255, 255, 255, 0.8)' }}>
              <InfoCircleOutlined /> The chart shows your energy usage over time. Green areas indicate lower usage, while purple areas show higher consumption.
            </Text>
          </Card>
        </Col>
      </Row>
      <style>
        {`
          @keyframes move-0 { 0% { transform: translate(0, 0); } 50% { transform: translate(100px, 50px); } 100% { transform: translate(0, 0); } }
          @keyframes move-1 { 0% { transform: translate(0, 0); } 50% { transform: translate(-80px, 30px); } 100% { transform: translate(0, 0); } }
          /* ... add more keyframes for move-2 to move-19 ... */
        `}
      </style>
    </div>
  );
};

export default Dashboard;


