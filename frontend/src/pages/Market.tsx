import { Card, Row, Col, Table, Tag, Tabs, Space, Statistic } from 'antd'
import { RiseOutlined, FallOutlined, FireOutlined, TrophyOutlined, LineChartOutlined } from '@ant-design/icons'

export default function Market() {
  // 熱門股票數據
  const hotStocks = [
    { symbol: '2330', name: '臺積電', price: 595.0, change: 12.5, changePercent: 2.15, volume: 28500 },
    { symbol: '2317', name: '鴻海', price: 108.5, change: -1.5, changePercent: -1.36, volume: 45200 },
    { symbol: '2454', name: '聯發科', price: 890.0, change: 25.0, changePercent: 2.89, volume: 12300 },
    { symbol: '2882', name: '國泰金', price: 45.8, change: 0.8, changePercent: 1.78, volume: 67800 },
    { symbol: '2412', name: '中華電', price: 125.5, change: -0.5, changePercent: -0.40, volume: 23400 },
  ]

  // 表格列配置
  const columns = [
    { 
      title: '代碼', 
      dataIndex: 'symbol', 
      key: 'symbol',
      render: (val: string) => <span style={{ fontWeight: 600, color: '#1890ff' }}>{val}</span>
    },
    { 
      title: '名稱', 
      dataIndex: 'name', 
      key: 'name',
      render: (val: string) => <span style={{ fontWeight: 600 }}>{val}</span>
    },
    { 
      title: '現價', 
      dataIndex: 'price', 
      key: 'price',
      render: (val: number) => <span style={{ fontSize: 16, fontWeight: 700 }}>${val.toFixed(2)}</span>
    },
    { 
      title: '漲跌', 
      dataIndex: 'change', 
      key: 'change',
      render: (val: number) => (
        <span className={val >= 0 ? 'text-up' : 'text-down'} style={{ fontWeight: 600 }}>
          {val >= 0 ? '+' : ''}{val.toFixed(2)}
        </span>
      )
    },
    { 
      title: '漲跌幅', 
      dataIndex: 'changePercent', 
      key: 'changePercent',
      render: (val: number) => (
        <Tag 
          color={val >= 0 ? 'red' : 'green'}
          style={{ fontWeight: 600, fontSize: 13 }}
        >
          {val >= 0 ? '+' : ''}{val.toFixed(2)}%
        </Tag>
      )
    },
    { 
      title: '成交量', 
      dataIndex: 'volume', 
      key: 'volume',
      render: (val: number) => `${val.toLocaleString()}`
    },
  ]

  return (
    <div>
      <Row gutter={[24, 24]} style={{ marginBottom: 24 }}>
        <Col span={8}>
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
                <span style={{ opacity: 0.9, fontSize: 14 }}>臺股大盤</span>
                <LineChartOutlined style={{ fontSize: 24 }} />
              </div>
              <div style={{ fontSize: 32, fontWeight: 700 }}>17,850</div>
              <div style={{ fontSize: 14, opacity: 0.9 }}>
                <RiseOutlined /> +125.5 (+0.71%)
              </div>
            </Space>
          </Card>
        </Col>
        <Col span={8}>
          <Card 
            className="card-shadow card-hover"
            style={{ 
              borderRadius: 16,
              background: 'linear-gradient(135deg, #f5222d 0%, #ff4d4f 100%)',
              color: 'white'
            }}
          >
            <Space direction="vertical" size={8} style={{ width: '100%' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ opacity: 0.9, fontSize: 14 }}>上漲家數</span>
                <RiseOutlined style={{ fontSize: 24 }} />
              </div>
              <div style={{ fontSize: 32, fontWeight: 700 }}>876</div>
              <div style={{ fontSize: 14, opacity: 0.9 }}>
                佔比 62%
              </div>
            </Space>
          </Card>
        </Col>
        <Col span={8}>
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
                <span style={{ opacity: 0.9, fontSize: 14 }}>下跌家數</span>
                <FallOutlined style={{ fontSize: 24 }} />
              </div>
              <div style={{ fontSize: 32, fontWeight: 700 }}>534</div>
              <div style={{ fontSize: 14, opacity: 0.9 }}>
                佔比 38%
              </div>
            </Space>
          </Card>
        </Col>
      </Row>

      <Card 
        title={
          <Space>
            <FireOutlined style={{ color: '#faad14', fontSize: 18 }} />
            <span style={{ fontSize: 16, fontWeight: 600 }}>熱門股票</span>
          </Space>
        }
        bordered={false}
        className="card-shadow"
        style={{ borderRadius: 16, marginBottom: 24 }}
      >
        <Tabs
          items={[
            {
              key: 'hot',
              label: (
                <span style={{ fontWeight: 600 }}>
                  <FireOutlined /> 熱門
                </span>
              ),
              children: (
                <Table 
                  columns={columns} 
                  dataSource={hotStocks}
                  rowKey="symbol"
                  pagination={false}
                  style={{ borderRadius: 8 }}
                />
              ),
            },
            {
              key: 'gainers',
              label: (
                <span style={{ fontWeight: 600 }}>
                  <RiseOutlined /> 漲幅榜
                </span>
              ),
              children: (
                <Table 
                  columns={columns} 
                  dataSource={hotStocks.filter(s => s.change > 0)}
                  rowKey="symbol"
                  pagination={false}
                  style={{ borderRadius: 8 }}
                />
              ),
            },
            {
              key: 'losers',
              label: (
                <span style={{ fontWeight: 600 }}>
                  <FallOutlined /> 跌幅榜
                </span>
              ),
              children: (
                <Table 
                  columns={columns} 
                  dataSource={hotStocks.filter(s => s.change < 0)}
                  rowKey="symbol"
                  pagination={false}
                  style={{ borderRadius: 8 }}
                />
              ),
            },
            {
              key: 'volume',
              label: (
                <span style={{ fontWeight: 600 }}>
                  <TrophyOutlined /> 成交量榜
                </span>
              ),
              children: (
                <Table 
                  columns={columns} 
                  dataSource={[...hotStocks].sort((a, b) => b.volume - a.volume)}
                  rowKey="symbol"
                  pagination={false}
                  style={{ borderRadius: 8 }}
                />
              ),
            },
          ]}
        />
      </Card>

      <Card 
        title={<span style={{ fontSize: 16, fontWeight: 600 }}>功能開發中</span>}
        bordered={false}
        className="card-shadow"
        style={{ borderRadius: 16 }}
      >
        <p style={{ fontSize: 14, color: '#8c8c8c', marginBottom: 12 }}>即將推出更多功能：</p>
        <Row gutter={[16, 16]}>
          <Col span={8}>
            <div style={{ padding: 16, background: '#f5f5f5', borderRadius: 8 }}>
              <LineChartOutlined style={{ fontSize: 24, color: '#1890ff', marginBottom: 8 }} />
              <div style={{ fontWeight: 600 }}>K線圖表</div>
              <div style={{ fontSize: 12, color: '#8c8c8c' }}>實時K線走勢</div>
            </div>
          </Col>
          <Col span={8}>
            <div style={{ padding: 16, background: '#f5f5f5', borderRadius: 8 }}>
              <FireOutlined style={{ fontSize: 24, color: '#faad14', marginBottom: 8 }} />
              <div style={{ fontWeight: 600 }}>技術指標</div>
              <div style={{ fontSize: 12, color: '#8c8c8c' }}>MA、KD、MACD等</div>
            </div>
          </Col>
          <Col span={8}>
            <div style={{ padding: 16, background: '#f5f5f5', borderRadius: 8 }}>
              <TrophyOutlined style={{ fontSize: 24, color: '#52c41a', marginBottom: 8 }} />
              <div style={{ fontWeight: 600 }}>五檔明細</div>
              <div style={{ fontSize: 12, color: '#8c8c8c' }}>買賣盤口數據</div>
            </div>
          </Col>
        </Row>
      </Card>
    </div>
  )
}
