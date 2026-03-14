import { Outlet, useNavigate } from 'react-router-dom'
import { Layout as AntLayout, Menu, Avatar, Dropdown, Badge, Space, Tooltip } from 'antd'
import {
  DashboardOutlined,
  StockOutlined,
  LineChartOutlined,
  PieChartOutlined,
  CodeOutlined,
  UnorderedListOutlined,
  BellOutlined,
  ReadOutlined,
  SettingOutlined,
  LogoutOutlined,
  UserOutlined,
  TrophyOutlined,
  ThunderboltOutlined,
} from '@ant-design/icons'
import { useAuthStore } from '../stores/authStore'

const { Header, Sider, Content } = AntLayout

export default function Layout() {
  const navigate = useNavigate()
  const { user, logout } = useAuthStore()

  const menuItems = [
    { key: '/', icon: <DashboardOutlined />, label: '儀錶板' },
    { key: '/trading', icon: <StockOutlined />, label: '交易' },
    { key: '/market', icon: <LineChartOutlined />, label: '行情' },
    { key: '/portfolio', icon: <PieChartOutlined />, label: '投資組合' },
    { key: '/strategy', icon: <CodeOutlined />, label: '策略' },
    { key: '/orders', icon: <UnorderedListOutlined />, label: '委託' },
    { key: '/alerts', icon: <BellOutlined />, label: '警報' },
    { key: '/news', icon: <ReadOutlined />, label: '資訊' },
  ]

  const userMenuItems = [
    {
      key: 'settings',
      icon: <SettingOutlined />,
      label: '設置',
      onClick: () => navigate('/settings'),
    },
    {
      type: 'divider' as const,
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: '登出',
      onClick: () => {
        logout()
        navigate('/login')
      },
    },
  ]

  return (
    <AntLayout style={{ minHeight: '100vh' }}>
      <Sider
        theme="light"
        width={240}
        style={{
          overflow: 'auto',
          height: '100vh',
          position: 'fixed',
          left: 0,
          top: 0,
          bottom: 0,
          boxShadow: '2px 0 8px rgba(0,0,0,0.05)',
          background: 'linear-gradient(180deg, #ffffff 0%, #f8f9fa 100%)',
        }}
      >
        <div style={{ 
          height: 64, 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          gap: 8,
          fontSize: 20,
          fontWeight: 'bold',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          padding: '0 16px',
        }}>
          <TrophyOutlined style={{ fontSize: 24, color: '#667eea' }} />
          投資交易平臺
        </div>
        <Menu
          mode="inline"
          defaultSelectedKeys={['/']}
          selectedKeys={[window.location.pathname]}
          items={menuItems}
          onClick={({ key }) => navigate(key)}
          style={{ 
            border: 'none',
            background: 'transparent'
          }}
        />
      </Sider>

      <AntLayout style={{ marginLeft: 240 }}>
        <Header style={{ 
          background: 'rgba(255, 255, 255, 0.95)', 
          backdropFilter: 'blur(10px)',
          padding: '0 32px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          boxShadow: '0 2px 16px rgba(0,0,0,0.06)',
          position: 'sticky',
          top: 0,
          zIndex: 100,
        }}>
          <Space size="large">
            <div style={{ 
              fontSize: 16, 
              fontWeight: 600,
              color: '#262626',
            }}>
              歡迎回來，{user?.username || '投資者'} 👋
            </div>
          </Space>
          
          <Space size={24}>
            <Tooltip title="快速交易">
              <ThunderboltOutlined 
                style={{ fontSize: 20, cursor: 'pointer', color: '#1890ff' }} 
                onClick={() => navigate('/trading')}
              />
            </Tooltip>
            
            <Badge count={5} size="small" offset={[-2, 2]}>
              <Tooltip title="通知">
                <BellOutlined 
                  style={{ fontSize: 20, cursor: 'pointer', color: '#8c8c8c' }} 
                />
              </Tooltip>
            </Badge>
            
            <Dropdown menu={{ items: userMenuItems }} placement="bottomRight">
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: 8, 
                cursor: 'pointer',
                padding: '4px 12px',
                borderRadius: 20,
                transition: 'all 0.3s',
              }}
              className="card-hover">
                <Avatar 
                  icon={<UserOutlined />} 
                  style={{ 
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' 
                  }}
                  size="large"
                />
                <span style={{ fontWeight: 500 }}>{user?.username || '用戶'}</span>
              </div>
            </Dropdown>
          </Space>
        </Header>
        
        <Content style={{ 
          margin: '24px', 
          minHeight: 'calc(100vh - 112px)',
        }}>
          <div className="fade-in">
            <Outlet />
          </div>
        </Content>
      </AntLayout>
    </AntLayout>
  )
}
