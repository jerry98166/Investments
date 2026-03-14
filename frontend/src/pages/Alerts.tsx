import { Card, Table, Tag, Button, Space, Row, Col, Switch, Modal, Form, Input, Select, InputNumber } from 'antd'
import { BellOutlined, PlusOutlined, DeleteOutlined, CheckCircleOutlined, ClockCircleOutlined, RiseOutlined, FallOutlined } from '@ant-design/icons'
import { useState } from 'react'

export default function Alerts() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [form] = Form.useForm()

  // 警報數據
  const alerts = [
    { 
      id: 1, 
      symbol: '2330', 
      name: '臺積電',
      condition: 'price_above',
      targetPrice: 600.0,
      currentPrice: 595.0,
      status: 'active',
      triggered: false,
      createTime: '2024-03-01 09:30:00'
    },
    { 
      id: 2, 
      symbol: '2317', 
      name: '鴻海',
      condition: 'price_below',
      targetPrice: 105.0,
      currentPrice: 108.5,
      status: 'active',
      triggered: false,
      createTime: '2024-03-02 14:20:00'
    },
    { 
      id: 3, 
      symbol: '2454', 
      name: '聯發科',
      condition: 'price_above',
      targetPrice: 880.0,
      currentPrice: 890.0,
      status: 'triggered',
      triggered: true,
      createTime: '2024-02-28 10:15:00'
    },
    { 
      id: 4, 
      symbol: '2882', 
      name: '國泰金',
      condition: 'change_percent',
      targetPrice: 3.0,
      currentPrice: 45.8,
      status: 'inactive',
      triggered: false,
      createTime: '2024-02-25 11:45:00'
    },
  ]

  const columns = [
    { 
      title: '股票', 
      key: 'stock',
      width: 120,
      render: (_: any, record: any) => (
        <div>
          <div style={{ fontWeight: 600, color: '#1890ff' }}>{record.symbol}</div>
          <div style={{ fontSize: 12, color: '#8c8c8c' }}>{record.name}</div>
        </div>
      )
    },
    { 
      title: '條件', 
      dataIndex: 'condition', 
      key: 'condition',
      width: 120,
      render: (val: string) => {
        const conditionMap: any = {
          price_above: { text: '價格突破', color: 'red', icon: <RiseOutlined /> },
          price_below: { text: '價格跌破', color: 'green', icon: <FallOutlined /> },
          change_percent: { text: '漲跌幅度', color: 'blue', icon: <BellOutlined /> }
        }
        return (
          <Tag color={conditionMap[val].color} icon={conditionMap[val].icon}>
            {conditionMap[val].text}
          </Tag>
        )
      }
    },
    { 
      title: '目標價格', 
      dataIndex: 'targetPrice', 
      key: 'targetPrice',
      width: 120,
      render: (val: number, record: any) => {
        if (record.condition === 'change_percent') {
          return <span style={{ fontWeight: 700 }}>{val.toFixed(1)}%</span>
        }
        return <span style={{ fontWeight: 700 }}>${val.toFixed(2)}</span>
      }
    },
    { 
      title: '當前價格', 
      dataIndex: 'currentPrice', 
      key: 'currentPrice',
      width: 120,
      render: (val: number) => <span style={{ fontWeight: 600 }}>${val.toFixed(2)}</span>
    },
    { 
      title: '狀態', 
      dataIndex: 'status', 
      key: 'status',
      width: 100,
      render: (val: string) => {
        const statusMap: any = {
          active: { text: '監控中', color: 'processing', icon: <ClockCircleOutlined /> },
          triggered: { text: '已觸發', color: 'success', icon: <CheckCircleOutlined /> },
          inactive: { text: '已停用', color: 'default', icon: <ClockCircleOutlined /> }
        }
        return (
          <Tag color={statusMap[val].color} icon={statusMap[val].icon}>
            {statusMap[val].text}
          </Tag>
        )
      }
    },
    { 
      title: '建立時間', 
      dataIndex: 'createTime', 
      key: 'createTime',
      width: 160
    },
    {
      title: '啟用',
      key: 'enabled',
      width: 80,
      render: (_: any, record: any) => (
        <Switch 
          checked={record.status === 'active'} 
          size="small"
        />
      )
    },
    {
      title: '操作',
      key: 'action',
      width: 100,
      render: () => (
        <Space>
          <Button type="link" size="small">編輯</Button>
          <Button type="link" danger size="small" icon={<DeleteOutlined />}>
            刪除
          </Button>
        </Space>
      )
    }
  ]

  const handleCreateAlert = () => {
    setIsModalOpen(true)
  }

  const handleModalOk = () => {
    form.validateFields().then(() => {
      setIsModalOpen(false)
      form.resetFields()
    })
  }

  const activeAlerts = alerts.filter(a => a.status === 'active')
  const triggeredAlerts = alerts.filter(a => a.status === 'triggered')

  return (
    <div>
      <Row gutter={[24, 24]} style={{ marginBottom: 24 }}>
        <Col span={6}>
          <Card 
            className="card-shadow card-hover"
            style={{ 
              borderRadius: 16,
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white'
            }}
          >
            <Space direction="vertical" size={8} style={{ width: '100%' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ opacity: 0.9, fontSize: 14 }}>全部警報</span>
                <BellOutlined style={{ fontSize: 24 }} />
              </div>
              <div style={{ fontSize: 32, fontWeight: 700 }}>{alerts.length}</div>
              <div style={{ fontSize: 12, opacity: 0.9 }}>
                即時監控中
              </div>
            </Space>
          </Card>
        </Col>
        <Col span={6}>
          <Card 
            className="card-shadow card-hover"
            style={{ 
              borderRadius: 16,
              background: 'linear-gradient(135deg, #faad14 0%, #ffc53d 100%)',
              color: 'white'
            }}
          >
            <Space direction="vertical" size={8} style={{ width: '100%' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ opacity: 0.9, fontSize: 14 }}>監控中</span>
                <ClockCircleOutlined style={{ fontSize: 24 }} />
              </div>
              <div style={{ fontSize: 32, fontWeight: 700 }}>{activeAlerts.length}</div>
              <div style={{ fontSize: 12, opacity: 0.9 }}>
                活躍警報
              </div>
            </Space>
          </Card>
        </Col>
        <Col span={6}>
          <Card 
            className="card-shadow card-hover"
            style={{ 
              borderRadius: 16,
              background: 'linear-gradient(135deg, #52c41a 0%, #73d13d 100%)',
              color: 'white'
            }}
          >
            <Space direction="vertical" size={8} style={{ width: '100%' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ opacity: 0.9, fontSize: 14 }}>已觸發</span>
                <CheckCircleOutlined style={{ fontSize: 24 }} />
              </div>
              <div style={{ fontSize: 32, fontWeight: 700 }}>{triggeredAlerts.length}</div>
              <div style={{ fontSize: 12, opacity: 0.9 }}>
                今日觸發
              </div>
            </Space>
          </Card>
        </Col>
        <Col span={6}>
          <Card 
            className="card-shadow card-hover"
            style={{ borderRadius: 16 }}
          >
            <Space direction="vertical" size={8} style={{ width: '100%' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ color: '#8c8c8c', fontSize: 14 }}>觸發率</span>
                <BellOutlined style={{ color: '#1890ff', fontSize: 24 }} />
              </div>
              <div style={{ fontSize: 32, fontWeight: 700, color: '#262626' }}>
                {((triggeredAlerts.length / alerts.length) * 100).toFixed(0)}%
              </div>
              <div style={{ fontSize: 12, color: '#8c8c8c' }}>
                準確預警
              </div>
            </Space>
          </Card>
        </Col>
      </Row>

      <Card 
        title={<span style={{ fontSize: 16, fontWeight: 600 }}>警報列表</span>}
        bordered={false}
        className="card-shadow"
        style={{ borderRadius: 16 }}
        extra={
          <Button 
            type="primary" 
            icon={<PlusOutlined />}
            className="btn-gradient"
            onClick={handleCreateAlert}
          >
            創建警報
          </Button>
        }
      >
        <Table 
          columns={columns} 
          dataSource={alerts}
          rowKey="id"
          pagination={{ pageSize: 10 }}
          style={{ borderRadius: 8 }}
        />
      </Card>

      <Modal
        title={
          <Space>
            <BellOutlined style={{ color: '#1890ff' }} />
            <span style={{ fontWeight: 600 }}>創建價格警報</span>
          </Space>
        }
        open={isModalOpen}
        onOk={handleModalOk}
        onCancel={() => setIsModalOpen(false)}
        okText="創建"
        cancelText="取消"
        width={500}
      >
        <Form form={form} layout="vertical" style={{ marginTop: 24 }}>
          <Form.Item 
            label="股票代碼" 
            name="symbol"
            rules={[{ required: true, message: '請輸入股票代碼' }]}
          >
            <Input placeholder="例如: 2330" size="large" />
          </Form.Item>

          <Form.Item 
            label="警報條件" 
            name="condition"
            rules={[{ required: true, message: '請選擇警報條件' }]}
          >
            <Select size="large" placeholder="選擇條件">
              <Select.Option value="price_above">
                <RiseOutlined /> 價格突破
              </Select.Option>
              <Select.Option value="price_below">
                <FallOutlined /> 價格跌破
              </Select.Option>
              <Select.Option value="change_percent">
                <BellOutlined /> 漲跌幅度
              </Select.Option>
            </Select>
          </Form.Item>

          <Form.Item 
            label="目標值" 
            name="targetValue"
            rules={[{ required: true, message: '請輸入目標值' }]}
          >
            <InputNumber
              size="large"
              style={{ width: '100%' }}
              placeholder="輸入目標價格或百分比"
              min={0}
              step={0.01}
            />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  )
}
