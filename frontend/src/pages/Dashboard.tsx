import { Row, Col, Card, Statistic, Table, Tag, Progress, Space } from 'antd'
import { ArrowUpOutlined, ArrowDownOutlined, DollarOutlined, RiseOutlined, FallOutlined, FireOutlined } from '@ant-design/icons'
import ReactECharts from 'echarts-for-react'

export default function Dashboard() {
  // 帳戶概覽數據
  const accountStats = {
    totalValue: 1200000,
    totalPnl: 200000,
    todayPnl: 15000,
    positions: 8,
    returnRate: 20.0,
  }

  // 持倉數據
  const positions = [
    { symbol: '2330', name: '台積電', quantity: 1000, price: 595.0, pnl: 15000, pnlPercent: 2.5 },
    { symbol: '2317', name: '鴻海', quantity: 2000, price: 108.5, pnl: -5000, pnlPercent: -2.2 },
    { symbol: '2454', name: '聯發科', quantity: 500, price: 980.0, pnl: 25000, pnlPercent: 5.4 },
  ]

  const columns = [
    { title: '代碼', dataIndex: 'symbol', key: 'symbol' },
    { title: '名稱', dataIndex: 'name', key: 'name' },
    { title: '數量', dataIndex: 'quantity', key: 'quantity' },
    { 
      title: '現價', 
      dataIndex: 'price', 
      key: 'price',
      render: (val: number) => `$${val.toFixed(2)}`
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

  // 權益曲線圖表配置
  const equityChartOption = {
    title: { 
      text: '', 
      left: 'center',
      textStyle: { fontSize: 14, fontWeight: 600 }
    },
    tooltip: { 
      trigger: 'axis',
      backgroundColor: 'rgba(255, 255, 255, 0.95)',
      borderColor: '#e8e8e8',
      borderWidth: 1,
      textStyle: { color: '#262626' },
      axisPointer: {
        type: 'cross',
        lineStyle: { type: 'dashed' }
      }
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: { 
      type: 'category',
      data: ['1月', '2月', '3月', '4月', '5月', '6月'],
      axisLine: { lineStyle: { color: '#e8e8e8' } },
      axisLabel: { color: '#8c8c8c' }
    },
    yAxis: { 
      type: 'value',
      axisLine: { lineStyle: { color: '#e8e8e8' } },
      axisLabel: { color: '#8c8c8c' },
      splitLine: { lineStyle: { type: 'dashed' } }
    },
    series: [{
      data: [1000000, 1050000, 1080000, 1120000, 1150000, 1200000],
      type: 'line',
      smooth: true,
      lineStyle: {
        width: 3,
        color: {
          type: 'linear',
          x: 0, y: 0, x2: 1, y2: 0,
          colorStops: [
            { offset: 0, color: '#667eea' },
            { offset: 1, color: '#764ba2' }
          ]
        }
      },
      areaStyle: {
        color: {
          type: 'linear',
          x: 0, y: 0, x2: 0, y2: 1,
          colorStops: [
            { offset: 0, color: 'rgba(102, 126, 234, 0.3)' },
            { offset: 1, color: 'rgba(102, 126, 234, 0.05)' }
          ]
        }
      },
      symbol: 'circle',
      symbolSize: 8,
      itemStyle: {
        color: '#667eea',
        borderWidth: 2,
        borderColor: '#fff'
      }
    }]
  }

  // 資產配置圖表
  const allocationChartOption = {
    title: { text: '', left: 'center' },
    tooltip: { 
      trigger: 'item',
      backgroundColor: 'rgba(255, 255, 255, 0.95)',
      borderColor: '#e8e8e8',
      borderWidth: 1,
      formatter: '{b}: {c} ({d}%)'
    },
    legend: {
      bottom: 10,
      left: 'center',
      textStyle: { fontSize: 12 }
    },
    series: [{
      type: 'pie',
      radius: ['40%', '70%'],
      avoidLabelOverlap: false,
      center: ['50%', '45%'],
      itemStyle: {
        borderRadius: 8,
        borderColor: '#fff',
        borderWidth: 2
      },
      label: {
        show: true,
        formatter: '{b}\n{d}%',
        fontSize: 12,
        fontWeight: 600
      },
      emphasis: {
        label: {
          show: true,
          fontSize: 14,
          fontWeight: 'bold'
        },
        itemStyle: {
          shadowBlur: 10,
          shadowOffsetX: 0,
          shadowColor: 'rgba(0, 0, 0, 0.3)'
        }
      },
      data: [
        { value: 700000, name: '股票', itemStyle: { color: '#667eea' } },
        { value: 300000, name: '期貨', itemStyle: { color: '#764ba2' } },
        { value: 200000, name: '現金', itemStyle: { color: '#f093fb' } },
      ],
    }]
  }

  return (
    <div>
      <Row gutter={[24, 24]}>
        <Col span={6}>
          <Card 
            className="card-shadow card-hover"
            style={{ 
              borderRadius: 16,
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              border: 'none',
            }}
          >
            <Space direction="vertical" size={8} style={{ width: '100%' }}>
              <div style={{ fontSize: 14, opacity: 0.9 }}>總資產</div>
              <div style={{ fontSize: 32, fontWeight: 700 }}>
                ${(accountStats.totalValue / 10000).toFixed(1)}万
              </div>
              <Progress 
                percent={accountStats.returnRate} 
                strokeColor="#fff" 
                trailColor="rgba(255,255,255,0.3)"
                showInfo={false}
              />
              <div style={{ fontSize: 12, opacity: 0.8 }}>
                收益率 +{accountStats.returnRate}%
              </div>
            </Space>
          </Card>
        </Col>
        <Col span={6}>
          <Card className="card-shadow card-hover" style={{ borderRadius: 16 }}>
            <Statistic
              title={<span style={{ color: '#8c8c8c', fontSize: 14 }}>總盈虐</span>}
              value={accountStats.totalPnl}
              precision={0}
              valueStyle={{ color: '#cf1322', fontSize: 28, fontWeight: 700 }}
              prefix={<ArrowUpOutlined />}
              suffix="NT$"
            />
            <div style={{ marginTop: 12, fontSize: 12, color: '#52c41a' }}>
              <ArrowUpOutlined /> 較昨日 +5.2%
            </div>
          </Card>
        </Col>
        <Col span={6}>
          <Card className="card-shadow card-hover" style={{ borderRadius: 16 }}>
            <Statistic
              title={<span style={{ color: '#8c8c8c', fontSize: 14 }}>今日盈虐</span>}
              value={accountStats.todayPnl}
              precision={0}
              valueStyle={{ 
                color: accountStats.todayPnl >= 0 ? '#cf1322' : '#389e0d',
                fontSize: 28,
                fontWeight: 700
              }}
              prefix={accountStats.todayPnl >= 0 ? <ArrowUpOutlined /> : <ArrowDownOutlined />}
              suffix="NT$"
            />
            <div style={{ marginTop: 12, fontSize: 12, color: '#faad14' }}>
              <FireOutlined /> 今日活躍
            </div>
          </Card>
        </Col>
        <Col span={6}>
          <Card className="card-shadow card-hover" style={{ borderRadius: 16 }}>
            <Statistic
              title={<span style={{ color: '#8c8c8c', fontSize: 14 }}>持倉數量</span>}
              value={accountStats.positions}
              valueStyle={{ fontSize: 28, fontWeight: 700, color: '#1890ff' }}
              prefix={<RiseOutlined />}
              suffix="筆"
            />
            <div style={{ marginTop: 12, fontSize: 12, color: '#8c8c8c' }}>
              多樣化投資組合
            </div>
          </Card>
        </Col>
      </Row>

      <Row gutter={[24, 24]} style={{ marginTop: 24 }}>
        <Col span={16}>
          <Card 
            title={<span style={{ fontSize: 16, fontWeight: 600 }}>帳戶權益曲線</span>}
            bordered={false}
            className="card-shadow"
            style={{ borderRadius: 16 }}
          >
            <ReactECharts option={equityChartOption} style={{ height: 340 }} />
          </Card>
        </Col>
        <Col span={8}>
          <Card 
            title={<span style={{ fontSize: 16, fontWeight: 600 }}>資產配置</span>}
            bordered={false}
            className="card-shadow"
            style={{ borderRadius: 16 }}
          >
            <ReactECharts option={allocationChartOption} style={{ height: 340 }} />
          </Card>
        </Col>
      </Row>

      <Row gutter={[24, 24]} style={{ marginTop: 24 }}>
        <Col span={24}>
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
        </Col>
      </Row>
    </div>
  )
}
