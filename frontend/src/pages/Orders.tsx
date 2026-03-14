import { Card, Table, Tag, Button, Space, Row, Col, Statistic, Tabs } from 'antd'
import { CheckCircleOutlined, ClockCircleOutlined, CloseCircleOutlined, DeleteOutlined, RiseOutlined, FallOutlined } from '@ant-design/icons'

export default function Orders() {
  // 訂單數據
  const allOrders = [
    { 
      id: 1, 
      symbol: '2330', 
      name: '台積電',
      side: 'buy', 
      orderType: 'limit',
      quantity: 100, 
      price: 595.0, 
      status: 'filled',
      filledQuantity: 100,
      time: '2024-03-06 10:25:30'
    },
    { 
      id: 2, 
      symbol: '2317', 
      name: '鴻海',
      side: 'sell', 
      orderType: 'limit',
      quantity: 200, 
      price: 108.5, 
      status: 'pending',
      filledQuantity: 0,
      time: '2024-03-06 11:15:20'
    },
    { 
      id: 3, 
      symbol: '2454', 
      name: '聯發科',
      side: 'buy', 
      orderType: 'market',
      quantity: 50, 
      price: 890.0, 
      status: 'filled',
      filledQuantity: 50,
      time: '2024-03-06 09:35:10'
    },
    { 
      id: 4, 
      symbol: '2882', 
      name: '國泰金',
      side: 'buy', 
      orderType: 'limit',
      quantity: 500, 
      price: 45.5, 
      status: 'cancelled',
      filledQuantity: 0,
      time: '2024-03-06 14:20:45'
    },
  ]

  const columns = [
    { 
      title: '時間', 
      dataIndex: 'time', 
      key: 'time',
      width: 160
    },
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
      title: '方向', 
      dataIndex: 'side', 
      key: 'side',
      width: 80,
      render: (val: string) => (
        <Tag 
          color={val === 'buy' ? 'red' : 'green'}
          icon={val === 'buy' ? <RiseOutlined /> : <FallOutlined />}
        >
          {val === 'buy' ? '買入' : '賣出'}
        </Tag>
      )
    },
    { 
      title: '類型', 
      dataIndex: 'orderType', 
      key: 'orderType',
      width: 80,
      render: (val: string) => {
        const typeMap: any = {
          market: '市價',
          limit: '限價',
          stop: '停損'
        }
        return <span style={{ fontWeight: 600 }}>{typeMap[val]}</span>
      }
    },
    { 
      title: '價格', 
      dataIndex: 'price', 
      key: 'price',
      width: 100,
      render: (val: number) => <span style={{ fontWeight: 700 }}>${val.toFixed(2)}</span>
    },
    { 
      title: '數量', 
      dataIndex: 'quantity', 
      key: 'quantity',
      width: 80,
      render: (val: number) => <span style={{ fontWeight: 600 }}>{val}</span>
    },
    { 
      title: '成交', 
      dataIndex: 'filledQuantity', 
      key: 'filledQuantity',
      width: 80,
      render: (val: number, record: any) => (
        <span style={{ 
          color: val === record.quantity ? '#52c41a' : '#8c8c8c',
          fontWeight: 600 
        }}>
          {val}/{record.quantity}
        </span>
      )
    },
    { 
      title: '狀態', 
      dataIndex: 'status', 
      key: 'status',
      width: 100,
      render: (val: string) => {
        const statusMap: any = {
          pending: { 
            text: '待成交', 
            color: 'processing',
            icon: <ClockCircleOutlined />
          },
          filled: { 
            text: '已成交', 
            color: 'success',
            icon: <CheckCircleOutlined />
          },
          cancelled: { 
            text: '已取消', 
            color: 'default',
            icon: <CloseCircleOutlined />
          },
        }
        return (
          <Tag 
            color={statusMap[val].color}
            icon={statusMap[val].icon}
          >
            {statusMap[val].text}
          </Tag>
        )
      }
    },
    {
      title: '操作',
      key: 'action',
      width: 100,
      render: (_: any, record: any) => (
        <Space>
          {record.status === 'pending' && (
            <Button type="link" danger size="small">撤單</Button>
          )}
          {record.status !== 'pending' && (
            <Button type="link" size="small" icon={<DeleteOutlined />}>刪除</Button>
          )}
        </Space>
      )
    }
  ]

  const filledOrders = allOrders.filter(o => o.status === 'filled')
  const pendingOrders = allOrders.filter(o => o.status === 'pending')
  const cancelledOrders = allOrders.filter(o => o.status === 'cancelled')

  return (
    <div>
      <Row gutter={[24, 24]} style={{ marginBottom: 24 }}>
        <Col span={6}>
          <Card 
            className="card-shadow card-hover"
            style={{ borderRadius: 16 }}
          >
            <Statistic
              title={<span style={{ fontSize: 14, color: '#8c8c8c' }}>全部訂單</span>}
              value={allOrders.length}
              valueStyle={{ fontSize: 32, fontWeight: 700, color: '#1890ff' }}
              suffix="筆"
            />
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
                <span style={{ opacity: 0.9, fontSize: 14 }}>已成交</span>
                <CheckCircleOutlined style={{ fontSize: 24 }} />
              </div>
              <div style={{ fontSize: 32, fontWeight: 700 }}>{filledOrders.length}</div>
              <div style={{ fontSize: 12, opacity: 0.9 }}>
                成交率 {((filledOrders.length / allOrders.length) * 100).toFixed(0)}%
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
                <span style={{ opacity: 0.9, fontSize: 14 }}>待成交</span>
                <ClockCircleOutlined style={{ fontSize: 24 }} />
              </div>
              <div style={{ fontSize: 32, fontWeight: 700 }}>{pendingOrders.length}</div>
              <div style={{ fontSize: 12, opacity: 0.9 }}>
                等待執行中
              </div>
            </Space>
          </Card>
        </Col>
        <Col span={6}>
          <Card 
            className="card-shadow card-hover"
            style={{ borderRadius: 16 }}
          >
            <Statistic
              title={<span style={{ fontSize: 14, color: '#8c8c8c' }}>已取消</span>}
              value={cancelledOrders.length}
              valueStyle={{ fontSize: 32, fontWeight: 700, color: '#8c8c8c' }}
              prefix={<CloseCircleOutlined />}
              suffix="笔"
            />
          </Card>
        </Col>
      </Row>

      <Card 
        title={<span style={{ fontSize: 16, fontWeight: 600 }}>订单列表</span>}
        bordered={false}
        className="card-shadow"
        style={{ borderRadius: 16 }}
      >
        <Tabs
          items={[
            {
              key: 'all',
              label: <span style={{ fontWeight: 600 }}>全部订单 ({allOrders.length})</span>,
              children: (
                <Table 
                  columns={columns} 
                  dataSource={allOrders}
                  rowKey="id"
                  pagination={{ pageSize: 10 }}
                  style={{ borderRadius: 8 }}
                />
              ),
            },
            {
              key: 'filled',
              label: (
                <span style={{ fontWeight: 600 }}>
                  <CheckCircleOutlined style={{ color: '#52c41a' }} /> 已成交 ({filledOrders.length})
                </span>
              ),
              children: (
                <Table 
                  columns={columns} 
                  dataSource={filledOrders}
                  rowKey="id"
                  pagination={{ pageSize: 10 }}
                  style={{ borderRadius: 8 }}
                />
              ),
            },
            {
              key: 'pending',
              label: (
                <span style={{ fontWeight: 600 }}>
                  <ClockCircleOutlined style={{ color: '#faad14' }} /> 待成交 ({pendingOrders.length})
                </span>
              ),
              children: (
                <Table 
                  columns={columns} 
                  dataSource={pendingOrders}
                  rowKey="id"
                  pagination={{ pageSize: 10 }}
                  style={{ borderRadius: 8 }}
                />
              ),
            },
            {
              key: 'cancelled',
              label: (
                <span style={{ fontWeight: 600 }}>
                  <CloseCircleOutlined style={{ color: '#8c8c8c' }} /> 已取消 ({cancelledOrders.length})
                </span>
              ),
              children: (
                <Table 
                  columns={columns} 
                  dataSource={cancelledOrders}
                  rowKey="id"
                  pagination={{ pageSize: 10 }}
                  style={{ borderRadius: 8 }}
                />
              ),
            },
          ]}
        />
      </Card>
    </div>
  )
}
