import React, { useState } from 'react';
import { Card, List, Input, Button, Modal, Form, Rate, Typography, Collapse, Timeline, Avatar, Tag } from 'antd';
import { searchFAQs, submitTicket, provideFeedback } from '../services/supportService';
import { SmileOutlined, MailOutlined, PhoneOutlined, CheckCircleOutlined } from '@ant-design/icons';

const { Title, Paragraph } = Typography;
const { TextArea } = Input;
const { Panel } = Collapse;

const Support = () => {
  const [faqs, setFaqs] = useState([
    {
      question: 'How can I track my energy usage?',
      answer: 'You can track your energy usage in real-time through the dashboard. It provides detailed insights into your consumption patterns.',
    },
    {
      question: 'What should I do if I encounter a problem with my smart meter?',
      answer: 'If you encounter any issues with your smart meter, please contact our customer support immediately. You can open a ticket, call us, or send an email.',
    },
    {
      question: 'How can I optimize my energy consumption?',
      answer: 'Our system provides personalized recommendations based on your usage patterns. You can find these suggestions in the "Insights" section of the dashboard.',
    },
  ]);

  const [isTicketModalVisible, setIsTicketModalVisible] = useState(false);
  const [isFeedbackModalVisible, setIsFeedbackModalVisible] = useState(false);

  const onSearch = async (value) => {
    const results = await searchFAQs(value);
    setFaqs(results);
  };

  const onTicketSubmit = async (values) => {
    await submitTicket(values);
    setIsTicketModalVisible(false);
  };

  const onFeedbackSubmit = async (values) => {
    await provideFeedback(values);
    setIsFeedbackModalVisible(false);
  };

  return (
    <div className="support">
      <Card title="Help Center">
        <Input.Search
          placeholder="Search for help..."
          onSearch={onSearch}
          style={{ width: 300, marginBottom: 16 }}
        />
        <Collapse defaultActiveKey={['1']}>
          {faqs.map((faq, index) => (
            <Panel header={faq.question} key={index}>
              <p>{faq.answer}</p>
            </Panel>
          ))}
        </Collapse>
      </Card>

      <Card title="Customer Support" style={{ marginTop: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <Button type="primary" size="large" onClick={() => setIsTicketModalVisible(true)}>
            Open Ticket
          </Button>
          <Button type="primary" size="large" href="tel:+1800SMARTMETER" icon={<PhoneOutlined />}>
            Call Us
          </Button>
          <Button type="primary" size="large" href="mailto:support@smartmeter.com" icon={<MailOutlined />}>
            Email
          </Button>
        </div>
        <Timeline style={{ marginTop: 24 }}>
          <Timeline.Item dot={<Avatar size="small" icon={<CheckCircleOutlined />} style={{ backgroundColor: '#52c41a' }} />}>
            Ticket Submitted
          </Timeline.Item>
          <Timeline.Item>
            Our support team is reviewing your request
            <Tag color="processing" style={{ marginLeft: 8 }}>
              In Progress
            </Tag>
          </Timeline.Item>
          <Timeline.Item>You will receive a response within 24 hours</Timeline.Item>
        </Timeline>
      </Card>

      <Card title="Feedback" style={{ marginTop: 24 }}>
        <div style={{ textAlign: 'center' }}>
          <Avatar size={64} icon={<SmileOutlined />} style={{ backgroundColor: '#ffbf00', marginBottom: 16 }} />
          <Title level={3}>We Value Your Feedback!</Title>
          <Paragraph>
            Your feedback helps us improve our services. Please take a moment to share your thoughts.
          </Paragraph>
          <Button type="primary" size="large" onClick={() => setIsFeedbackModalVisible(true)}>
            Provide Feedback
          </Button>
        </div>
      </Card>

      {/* Modals for ticket and feedback... */}
    </div>
  );
};

export default Support;