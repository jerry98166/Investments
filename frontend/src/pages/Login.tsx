import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Form, Input, Button, Card, message, Tabs, Space, Divider } from 'antd'
import { UserOutlined, LockOutlined, MailOutlined, TrophyOutlined, LineChartOutlined, SafetyCertificateOutlined } from '@ant-design/icons'
import { authAPI } from '../services/api'
import { useAuthStore } from '../stores/authStore'

export default function Login() {
  const [loading, setLoading] = useState(false)
  const [activeTab, setActiveTab] = useState('login')
  const navigate = useNavigate()
  const { login } = useAuthStore()

  const handleLogin = async (values: any) => {
    setLoading(true)
    try {
      const data = await authAPI.login(values.username, values.password)
      login(data.access_token, { 
        id: 1, 
        username: values.username, 
        email: '' 
      })
      message.success('登入成功')
      navigate('/')
    } catch (error: any) {
      message.error(error.response?.data?.detail || '登入失敗')
    } finally {
      setLoading(false)
    }
  }

  const handleRegister = async (values: any) => {
    setLoading(true)
    try {
      await authAPI.register(values)
      message.success('註冊成功，請登入')
      setActiveTab('login')
    } catch (error: any) {
      message.error(error.response?.data?.detail || '註冊失敗')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ 
      height: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* 背景裝飾 */}
      <div style={{
        position: 'absolute',
        top: '-10%',
        left: '-10%',
        width: '40%',
        height: '40%',
        borderRadius: '50%',
        background: 'rgba(255, 255, 255, 0.1)',
        filter: 'blur(60px)'
      }} />
      <div style={{
        position: 'absolute',
        bottom: '-10%',
        right: '-10%',
        width: '40%',
        height: '40%',
        borderRadius: '50%',
        background: 'rgba(255, 255, 255, 0.1)',
        filter: 'blur(60px)'
      }} />

      <div style={{ 
        display: 'flex', 
        gap: 48, 
        alignItems: 'center',
        position: 'relative',
        zIndex: 1
      }}>
        {/* 左側宣傳區域 */}
        <div style={{ 
          color: 'white',
          maxWidth: 400
        }}>
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: 12,
            marginBottom: 24
          }}>
            <TrophyOutlined style={{ fontSize: 48 }} />
            <h1 style={{ 
              fontSize: 36, 
              margin: 0,
              fontWeight: 700,
              color: 'white'
            }}>
              投資交易平臺
            </h1>
          </div>
          
          <p style={{ 
            fontSize: 18, 
            opacity: 0.95,
            lineHeight: 1.8,
            marginBottom: 32
          }}>
            專業的個人投資管理系統<br />
            連接富邦證券，智能交易，精準決策
          </p>

          <Space direction="vertical" size={20} style={{ width: '100%' }}>
            <div style={{ 
              padding: 20, 
              background: 'rgba(255, 255, 255, 0.15)',
              borderRadius: 12,
              backdropFilter: 'blur(10px)'
            }}>
              <Space>
                <LineChartOutlined style={{ fontSize: 24 }} />
                <div>
                  <div style={{ fontWeight: 600, fontSize: 16 }}>即時行情</div>
                  <div style={{ fontSize: 13, opacity: 0.9 }}>毫秒級數據更新</div>
                </div>
              </Space>
            </div>
            
            <div style={{ 
              padding: 20, 
              background: 'rgba(255, 255, 255, 0.15)',
              borderRadius: 12,
              backdropFilter: 'blur(10px)'
            }}>
              <Space>
                <TrophyOutlined style={{ fontSize: 24 }} />
                <div>
                  <div style={{ fontWeight: 600, fontSize: 16 }}>智能策略</div>
                  <div style={{ fontSize: 13, opacity: 0.9 }}>AI輔助決策</div>
                </div>
              </Space>
            </div>

            <div style={{ 
              padding: 20, 
              background: 'rgba(255, 255, 255, 0.15)',
              borderRadius: 12,
              backdropFilter: 'blur(10px)'
            }}>
              <Space>
                <SafetyCertificateOutlined style={{ fontSize: 24 }} />
                <div>
                  <div style={{ fontWeight: 600, fontSize: 16 }}>安全可靠</div>
                  <div style={{ fontSize: 13, opacity: 0.9 }}>銀行級加密</div>
                </div>
              </Space>
            </div>
          </Space>
        </div>

        {/* 右側登入卡片 */}
        <Card 
          style={{ 
            width: 420, 
            boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
            borderRadius: 16
          }}
          bordered={false}
        >
          <div style={{ textAlign: 'center', marginBottom: 32 }}>
            <div style={{ 
              fontSize: 32, 
              fontWeight: 700,
              marginBottom: 8,
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              歡迎回來
            </div>
            <p style={{ color: '#8c8c8c', fontSize: 14 }}>登入您的帳戶開始交易</p>
          </div>

          <Tabs 
            activeKey={activeTab} 
            onChange={setActiveTab}
            centered
            items={[
              {
                key: 'login',
                label: <span style={{ fontWeight: 600, fontSize: 15 }}>登入</span>,
                children: (
                  <Form onFinish={handleLogin} autoComplete="off">
                    <Form.Item 
                      name="username" 
                      rules={[{ required: true, message: '請輸入用戶名' }]}
                    >
                      <Input 
                        prefix={<UserOutlined style={{ color: '#8c8c8c' }} />} 
                        placeholder="用戶名" 
                        size="large"
                        style={{ borderRadius: 8 }}
                      />
                    </Form.Item>
                    <Form.Item 
                      name="password" 
                      rules={[{ required: true, message: '請輸入密碼' }]}
                    >
                      <Input.Password 
                        prefix={<LockOutlined style={{ color: '#8c8c8c' }} />} 
                        placeholder="密碼" 
                        size="large"
                        style={{ borderRadius: 8 }}
                      />
                    </Form.Item>
                    <Form.Item>
                      <Button 
                        type="primary" 
                        htmlType="submit" 
                        block 
                        size="large" 
                        loading={loading}
                        className="btn-gradient"
                        style={{
                          height: 48,
                          fontSize: 16,
                          fontWeight: 600,
                          borderRadius: 8
                        }}
                      >
                        立即登入
                      </Button>
                    </Form.Item>
                  </Form>
                ),
              },
              {
                key: 'register',
                label: <span style={{ fontWeight: 600, fontSize: 15 }}>註冊</span>,
                children: (
                  <Form onFinish={handleRegister} autoComplete="off">
                    <Form.Item 
                      name="username" 
                      rules={[{ required: true, message: '請輸入用戶名' }]}
                    >
                      <Input 
                        prefix={<UserOutlined style={{ color: '#8c8c8c' }} />} 
                        placeholder="用戶名" 
                        size="large"
                        style={{ borderRadius: 8 }}
                      />
                    </Form.Item>
                    <Form.Item 
                      name="email" 
                      rules={[{ required: true, type: 'email', message: '請輸入有效的郵箱' }]}
                    >
                      <Input 
                        prefix={<MailOutlined style={{ color: '#8c8c8c' }} />} 
                        placeholder="郵箱" 
                        size="large"
                        style={{ borderRadius: 8 }}
                      />
                    </Form.Item>
                    <Form.Item 
                      name="password" 
                      rules={[{ required: true, min: 6, message: '密碼至少6個字元' }]}
                    >
                      <Input.Password 
                        prefix={<LockOutlined style={{ color: '#8c8c8c' }} />} 
                        placeholder="密碼（至少6位）" 
                        size="large"
                        style={{ borderRadius: 8 }}
                      />
                    </Form.Item>
                    <Form.Item name="full_name">
                      <Input 
                        prefix={<UserOutlined style={{ color: '#8c8c8c' }} />} 
                        placeholder="姓名（選填）" 
                        size="large"
                        style={{ borderRadius: 8 }}
                      />
                    </Form.Item>
                    <Form.Item>
                      <Button 
                        type="primary" 
                        htmlType="submit" 
                        block 
                        size="large" 
                        loading={loading}
                        className="btn-gradient"
                        style={{
                          height: 48,
                          fontSize: 16,
                          fontWeight: 600,
                          borderRadius: 8
                        }}
                      >
                        建立帳戶
                      </Button>
                    </Form.Item>
                  </Form>
                ),
              },
            ]}
          />

          <Divider style={{ margin: '24px 0' }}>
            <span style={{ color: '#8c8c8c', fontSize: 13 }}>快速體驗</span>
          </Divider>

          <div style={{ textAlign: 'center', color: '#8c8c8c', fontSize: 13 }}>
            <p>測試帳號: demo / 密碼: 123456</p>
          </div>
        </Card>
      </div>
    </div>
  )
}
