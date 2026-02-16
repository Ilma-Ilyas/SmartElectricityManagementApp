import React, { useState, useEffect } from 'react';
import { Card, Row, Col, Typography, Button, Modal, Form, InputNumber, List, Select, message } from 'antd';
import { DollarOutlined, CreditCardOutlined, CheckCircleOutlined, CloseCircleOutlined } from '@ant-design/icons';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, CartesianGrid } from 'recharts';
import { useSocket } from '../services/socketService';

const { Text, Title } = Typography;

const Billing = () => {
  const [bills, setBills] = useState([]);
  const [paymentHistory, setPaymentHistory] = useState([]);
  const [isPaymentModalVisible, setIsPaymentModalVisible] = useState(false);

  useSocket('billUpdate', (data) => {
    setBills(data.bills);
  });

  useEffect(() => {
    // Simulating fetching payment history data
    const fetchPaymentHistory = () => {
      const history = [
        { id: 1, amount: 5000, date: '2024-05-15', method: 'Credit Card' },
        { id: 2, amount: 4500, date: '2024-04-15', method: 'Bank Transfer' },
        { id: 3, amount: 5200, date: '2024-03-15', method: 'PayPal' },
      ];
      setPaymentHistory(history);
    };

    // Simulating fetching bill comparison data
    const fetchBillComparisonData = () => {
      const data = [
        { month: 'Jan', amount: 4500, usage: 200 },
        { month: 'Feb', amount: 5000, usage: 220 },
        { month: 'Mar', amount: 5200, usage: 240 },
        { month: 'Apr', amount: 4800, usage: 210 },
        { month: 'May', amount: 5100, usage: 230 },
        { month: 'Jun', amount: 5000, usage: 225 },
      ];
      setBills(data);
    };

    fetchPaymentHistory();
    fetchBillComparisonData();
  }, []);

  const handlePayment = (values) => {
    console.log('Processing payment:', values);
    message.success('Payment processed successfully!');
    setIsPaymentModalVisible(false);
  };

  const columns = [
    { title: 'Month', dataIndex: 'month', key: 'month' },
    { title: 'Amount', dataIndex: 'amount', key: 'amount', render: (val) => `LKR ${val.toFixed(2)}` },
    { title: 'Due Date', dataIndex: 'dueDate', key: 'dueDate' },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status) =>
        status === 'paid' ? (
          <CheckCircleOutlined style={{ color: 'green' }} />
        ) : (
          <CloseCircleOutlined style={{ color: 'red' }} />
        ),
    },
    {
      title: 'Action',
      key: 'action',
      render: (_, record) =>
        record.status !== 'paid' && (
          <Button onClick={() => setIsPaymentModalVisible(true)}>Pay Now</Button>
        ),
    },
  ];

  return (
    <div className="billing">
      <Row gutter={16}>
        <Col span={16}>
          <Card title="Current Bill">
            <Title level={2}>
              <DollarOutlined /> LKR 5000.00
            </Title>
            <Text>Due on June 15, 2024</Text>
            <Button
              type="primary"
              icon={<CreditCardOutlined />}
              size="large"
              style={{ marginTop: 20 }}
              onClick={() => setIsPaymentModalVisible(true)}
            >
              Pay Now
            </Button>
          </Card>
        </Col>
        <Col span={8}>
          <Card title="Payment History">
            <List
              dataSource={paymentHistory}
              renderItem={(item) => (
                <List.Item>
                  <List.Item.Meta
                    title={`LKR ${item.amount} - ${item.date}`}
                    description={item.method}
                  />
                </List.Item>
              )}
            />
          </Card>
        </Col>
      </Row>

      <Card title="Bill Comparison" style={{ marginTop: 20 }}>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={bills}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip formatter={(value) => `LKR ${value}`} />
            <Legend />
            <Bar dataKey="amount" fill="#8884d8" name="Bill Amount" />
            <Bar dataKey="usage" fill="#82ca9d" name="Usage (kWh)" />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      <Modal
        title="Make Payment"
        visible={isPaymentModalVisible}
        onCancel={() => setIsPaymentModalVisible(false)}
        footer={null}
      >
        <Form onFinish={handlePayment}>
          <Form.Item name="amount" label="Amount" rules={[{ required: true }]}>
            <InputNumber prefix="LKR" min={0} step={0.01} />
          </Form.Item>
          <Form.Item name="method" label="Payment Method" rules={[{ required: true }]}>
            <Select>
              <Select.Option value="credit">Credit Card</Select.Option>
              <Select.Option value="bank">Bank Transfer</Select.Option>
              <Select.Option value="paypal">PayPal</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit">
              Confirm Payment
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default Billing;