import React, { useState, useEffect } from 'react';
import { Layout, Nav, Button, Avatar, Dropdown } from '@douyinfe/semi-ui';
import { IconHome, IconHistogram, IconLive, IconSetting, IconBell, IconHelpCircle } from '@douyinfe/semi-icons';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';

const { Header, Footer, Sider, Content } = Layout;

const DashboardLayout = () => {
  const [isClient, setIsClient] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setIsClient(true);
    // Check login status
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (!isLoggedIn) {
      navigate('/login');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    navigate('/login');
  };

  if (!isClient) {
    return null; // Render nothing on server to ensure CSR-only behavior for dashboard
  }

  return (
    <Layout style={{ height: '100vh', width: '100vw', padding: 0 }}>
      <Sider style={{ backgroundColor: 'var(--semi-color-bg-1)' }}>
        <Nav
          defaultSelectedKeys={[location.pathname]}
          style={{ height: '100%' }}
          items={[
            { itemKey: '/dashboard', text: '概览', icon: <IconHome /> },
            { itemKey: '/dashboard/analysis', text: '分析页', icon: <IconHistogram /> },
            { itemKey: '/dashboard/monitor', text: '监控页', icon: <IconLive /> },
            { itemKey: '/dashboard/settings', text: '设置', icon: <IconSetting /> },
          ]}
          onSelect={data => navigate(data.itemKey)}
          header={{
            logo: <IconLive style={{ fontSize: 36 }} />,
            text: 'ZK Admin'
          }}
          footer={{
            collapseButton: true,
          }}
        />
      </Sider>
      <Layout>
        <Header style={{ backgroundColor: 'var(--semi-color-bg-1)', height: '60px', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
                {/* Breadcrumb could go here */}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <Button theme="borderless" icon={<IconBell />} style={{ color: 'var(--semi-color-text-2)' }} />
                <Button theme="borderless" icon={<IconHelpCircle />} style={{ color: 'var(--semi-color-text-2)' }} />
                <Dropdown
                    render={
                        <Dropdown.Menu>
                            <Dropdown.Item onClick={handleLogout}>退出登录</Dropdown.Item>
                        </Dropdown.Menu>
                    }
                >
                    <Avatar color="orange" size="small">Admin</Avatar>
                </Dropdown>
            </div>
        </Header>
        <Content
          style={{
            padding: '24px',
            backgroundColor: 'var(--semi-color-bg-0)',
          }}
        >
          <div
            style={{
              borderRadius: '10px',
              border: '1px solid var(--semi-color-border)',
              height: '100%',
              padding: '32px',
              backgroundColor: 'var(--semi-color-bg-1)',
              overflowY: 'auto'
            }}
          >
            <Outlet />
          </div>
        </Content>
        <Footer
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            padding: '20px',
            color: 'var(--semi-color-text-2)',
            backgroundColor: 'var(--semi-color-bg-0)',
          }}
        >
          <span
            style={{
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <span>Copyright © 2024 ZK Inc. All Rights Reserved. </span>
          </span>
          <span>
            <span>反馈建议</span>
          </span>
        </Footer>
      </Layout>
    </Layout>
  );
};

export default DashboardLayout;
