import React from 'react';
import { Card, Row, Col, Typography, Select, List } from 'antd';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const { Title, Text } = Typography;
const { Option } = Select;

const Analytics = () => {
  // Sample data for usage patterns (daily)
  const usagePatterns = [
    { time: '00:00', usage: 1.2 },
    { time: '02:00', usage: 0.8 },
    { time: '04:00', usage: 0.5 },
    { time: '06:00', usage: 1.0 },
    { time: '08:00', usage: 2.5 },
    { time: '10:00', usage: 3.2 },
    { time: '12:00', usage: 3.8 },
    { time: '14:00', usage: 3.5 },
    { time: '16:00', usage: 4.0 },
    { time: '18:00', usage: 4.5 },
    { time: '20:00', usage: 3.2 },
    { time: '22:00', usage: 2.0 },
  ];

  // Sample data for cost forecasting
  const forecast = {
    nextMonth: 125.50,
    trend: 'down',
    change: 12,
  };

  // Sample data for peak usage hours
  const peakUsageHours = [
    { hour: '12 AM', usage: 1.2 },
    { hour: '1 AM', usage: 1.0 },
    { hour: '2 AM', usage: 0.8 },
    { hour: '3 AM', usage: 0.6 },
    { hour: '4 AM', usage: 0.5 },
    { hour: '5 AM', usage: 0.7 },
    { hour: '6 AM', usage: 1.0 },
    { hour: '7 AM', usage: 1.8 },
    { hour: '8 AM', usage: 2.5 },
    { hour: '9 AM', usage: 2.8 },
    { hour: '10 AM', usage: 3.0 },
    { hour: '11 AM', usage: 3.2 },
    { hour: '12 PM', usage: 3.8 },
    { hour: '1 PM', usage: 3.7 },
    { hour: '2 PM', usage: 3.5 },
    { hour: '3 PM', usage: 3.6 },
    { hour: '4 PM', usage: 4.0 },
    { hour: '5 PM', usage: 4.2 },
    { hour: '6 PM', usage: 4.5 },
    { hour: '7 PM', usage: 4.3 },
    { hour: '8 PM', usage: 3.8 },
    { hour: '9 PM', usage: 3.2 },
    { hour: '10 PM', usage: 2.5 },
    { hour: '11 PM', usage: 1.8 },
  ];

  // Sample data for energy-saving tips
  const savingTips = [
    { title: 'Shift Laundry to Off-Peak', description: 'Run washer/dryer during night', savingsPotential: '20-30% on laundry' },
    { title: 'Smart Thermostat', description: 'Adjust temp automatically', savingsPotential: '10-15% on HVAC' },
    { title: 'LED Bulbs', description: 'Replace old bulbs with LEDs', savingsPotential: '75% on lighting' },
  ];

  return (
    <div className="analytics">
      <Row gutter={16}>
        <Col span={16}>
          <Card title="Consumption Analysis">
            <Select defaultValue="daily" style={{ width: 120, marginBottom: 20 }}>
              <Option value="daily">Daily</Option>
              <Option value="weekly">Weekly</Option>
              <Option value="monthly">Monthly</Option>
            </Select>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={usagePatterns}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip formatter={(value) => `${value} kWh`} />
                <Line type="monotone" dataKey="usage" stroke="#8884d8" />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </Col>
        <Col span={8}>
          <Card title="Cost Forecasting">
            <Title level={3}>${forecast.nextMonth.toFixed(2)}</Title>
            <Text>Estimated Next Month's Bill</Text>
            <br />
            <Text type={forecast.trend === 'up' ? 'danger' : 'success'}>
              {forecast.trend === 'up' ? '↑' : '↓'} {forecast.change}% vs. Last Month
            </Text>
          </Card>
        </Col>
      </Row>

      <Row gutter={16} style={{ marginTop: 20 }}>
        <Col span={12}>
          <Card title="Peak Usage Hours">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={peakUsageHours}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="hour" />
                <YAxis />
                <Tooltip formatter={(value) => `${value} kWh`} />
                <Bar dataKey="usage" fill="#8884d8" />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </Col>
        <Col span={12}>
          <Card title="Energy-Saving Tips">
            <List
              itemLayout="horizontal"
              dataSource={savingTips}
              renderItem={item => (
                <List.Item>
                  <List.Item.Meta
                    title={item.title}
                    description={item.description}
                  />
                  <div>{item.savingsPotential}</div>
                </List.Item>
              )}
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Analytics;