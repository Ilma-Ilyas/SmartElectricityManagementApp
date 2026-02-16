import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Switch } from 'antd';
import { DashboardOutlined, DollarOutlined, BarChartOutlined, SettingOutlined, QuestionCircleOutlined } from '@ant-design/icons';

const Navbar = ({ darkMode, setDarkMode }) => {
  const location = useLocation();

  return (
    <div className="navbar">
      <div className="logo">SmartMet</div>
      <Menu theme={darkMode ? 'dark' : 'light'} mode="horizontal" selectedKeys={[location.pathname]}>
        <Menu.Item key="/" icon={<DashboardOutlined />}>
          <Link to="/">Dashboard</Link>
        </Menu.Item>
        <Menu.Item key="/billing" icon={<DollarOutlined />}>
          <Link to="/billing">Billing</Link>
        </Menu.Item>
        <Menu.Item key="/analytics" icon={<BarChartOutlined />}>
          <Link to="/analytics">Analytics</Link>
        </Menu.Item>
        <Menu.Item key="/settings" icon={<SettingOutlined />}>
          <Link to="/settings">Settings</Link>
        </Menu.Item>
        <Menu.Item key="/support" icon={<QuestionCircleOutlined />}>
          <Link to="/support">Support</Link>
        </Menu.Item>
      </Menu>
      <Switch
        checked={darkMode}
        onChange={() => setDarkMode(!darkMode)}
        checkedChildren="🌙"
        unCheckedChildren="☀️"
      />
    </div>
  );
};

export default Navbar;