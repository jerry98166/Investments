import { Card, Table, Tag, Statistic, Row, Col, Progress, Space } from 'antd'
import { RiseOutlined, FallOutlined, DollarOutlined, PieChartOutlined } from '@ant-design/icons'

export default function Portfolio() {
  const positions = [
    { 
      symbol: '2330', 
      name: '臺積電', 
      quantity: 1000, 
      avgPrice: 580.0,
      currentPrice: 595.0, 
      marketValue: 595000,
      costBasis: 580000,
      pnl: 15000, 
      pnlPercent: 2.59
    },
    { 
      symbol: '2317', 
      name: '鴻海', 
      quantity: 2000, 
      avgPrice: 110.5,
      currentPrice: 108.5, 
      marketValue: 217000,
      costBasis: 221000,
      pnl: -4000, 
      pnlPercent: -1.81
    },
  ]

  const columns = [
    { title: '代碼', dataIndex: 'symbol', key: 'symbol' },
    { title: '名稱', dataIndex: 'name', key: 'name' },
    { title: '數量', dataIndex: 'quantity', key: 'quantity' },
    { 
      title: '成本價', 
      dataIndex: 'avgPrice', 
      key: 'avgPrice',
      render: (val: number) => `$${val.toFixed(2)}`
    },
    { 
      title: '現價', 
      dataIndex: 'currentPrice', 
      key: 'currentPrice',
      render: (val: number) => `$${val.toFixed(2)}`
    },
    { 
      title: '市值', 
      dataIndex: 'marketValue', 
      key: 'marketValue',
      render: (val: number) => `$${val.toLocaleString()}`
    },
    { 
      title: '盈虐', 
      dataIndex: 'pnl', 
      key: 'pnl',
      render: (val: number) => (
        <span className={val >= 0 ? 'text-up' : 'text-down'}>
          {val >= 0 ? '+' : ''}{val.toLocaleString()}
        </span>
      )
    },
    { 
      title: '盈虐率', 
      dataIndex: 'pnlPercent', 
      key: 'pnlPercent',
      render: (val: number) => (
        <Tag color={val >= 0 ? 'red' : 'green'}>
          {val >= 0 ? '+' : ''}{val.toFixed(2)}%
        </Tag>
      )
    },
  ]

  const totalValue = positions.reduce((sum, pos) => sum + pos.marketValue, 0)
  const totalCost = positions.reduce((sum, pos) => sum + pos.costBasis, 0)
  const totalPnl = totalValue - totalCost
  const totalPnlPercent = (totalPnl / totalCost) * 100

  return (
    <div>
      <Row gutter={[24, 24]} style={{ marginBottom: 24 }}>
        <Col span={6}>
          <Card 
            className="card-shadow card-hover"
            style={{ borderRadius: 16 }}
          >
            <Space direction="vertical" size={8} style={{ width: '100%' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ color: '#8c8c8c', fontSize: 14 }}>總市值</span>
                <DollarOutlined style={{ color: '#1890ff', fontSize: 20 }} />
              </div>
              <div style={{ fontSize: 28, fontWeight: 700, color: '#262626' }}>
                ${(totalValue / 10000).toFixed(1)}萬
              </div>
              <Progress 
                percent={75} 
                strokeColor="#1890ff"
                showInfo={false}
                size="small"
              />
              <div style={{ fontSize: 12, color: '#8c8c8c' }}>
                投資組合健康度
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
                <span style={{ color: '#8c8c8c', fontSize: 14 }}>總成本</span>
                <PieChartOutlined style={{ color: '#722ed1', fontSize: 20 }} />
              </div>
              <div style={{ fontSize: 28, fontWeight: 700, color: '#262626' }}>
                ${(totalCost / 10000).toFixed(1)}萬
              </div>
              <div style={{ fontSize: 12, color: '#8c8c8c' }}>
                初始投資金額
              </div>
            </Space>
          </Card>
        </Col>
        <Col span={6}>
          <Card 
            className="card-shadow card-hover"
            style={{ 
              borderRadius: 16,
              background: totalPnl >= 0 ? 'linear-gradient(135deg, #f5222d 0%, #ff4d4f 100%)' : 'linear-gradient(135deg, #52c41a 0%, #73d13d 100%)',
              color: 'white'
            }}
          >
            <Space direction="vertical" size={8} style={{ width: '100%' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ opacity: 0.9, fontSize: 14 }}>總盈虐</span>
                {totalPnl >= 0 ? <RiseOutlined style={{ fontSize: 20 }} /> : <FallOutlined style={{ fontSize: 20 }} />}
              </div>
              <div style={{ fontSize: 28, fontWeight: 700 }}>
                {totalPnl >= 0 ? '+' : ''}{(totalPnl / 10000).toFixed(1)}萬
              </div>
              <div style={{ fontSize: 12, opacity: 0.9 }}>
                {totalPnl >= 0 ? '獲利中' : '虐損中'}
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
                <span style={{ color: '#8c8c8c', fontSize: 14 }}>盈虐率</span>
                {totalPnlPercent >= 0 ? <RiseOutlined style={{ color: '#cf1322', fontSize: 20 }} /> : <FallOutlined style={{ color: '#52c41a', fontSize: 20 }} />}
              </div>
              <div style={{ 
                fontSize: 28, 
                fontWeight: 700, 
                color: totalPnlPercent >= 0 ? '#cf1322' : '#52c41a'
              }}>
                {totalPnlPercent >= 0 ? '+' : ''}{totalPnlPercent.toFixed(2)}%
              </div>
              <Progress 
                percent={Math.abs(totalPnlPercent) * 5}
                strokeColor={totalPnlPercent >= 0 ? '#cf1322' : '#52c41a'}
                showInfo={false}
                size="small"
              />
            </Space>
          </Card>
        </Col>
      </Row>

      <Card 
        title={<span style={{ fontSize: 16, fontWeight: 600 }}>持倉明細</span>}
        bordered={false}
        className="card-shadow"
        style={{ borderRadius: 16 }}
      >
        <Table 
          columns={columns} 
          dataSource={positions}
          rowKey="symbol"
          pagination={false}
          style={{ borderRadius: 8 }}
        />
      </Card>
    </div>
  )
}
