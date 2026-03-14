import { Card, Row, Col, Table, Tag, Button, Space, Statistic, Progress } from 'antd'
import { RocketOutlined, ThunderboltOutlined, CodeOutlined, LineChartOutlined, TrophyOutlined, FireOutlined } from '@ant-design/icons'
import ReactECharts from 'echarts-for-react'

export default function Strategy() {
  // 策略數據
  const strategies = [
    { 
      id: 1, 
      name: '均線多頭策略', 
      status: 'running', 
      return: 15.8,
      winRate: 68.5,
      trades: 45,
      createDate: '2024-01-15'
    },
    { 
      id: 2, 
      name: 'KD金叉策略', 
      status: 'stopped', 
      return: -3.2,
      winRate: 42.3,
      trades: 28,
      createDate: '2024-02-01'
    },
    { 
      id: 3, 
      name: '突破策略', 
      status: 'running', 
      return: 22.5,
      winRate: 75.2,
      trades: 62,
      createDate: '2024-01-08'
    },
  ]

  const columns = [
    { 
      title: '策略名稱', 
      dataIndex: 'name', 
      key: 'name',
      render: (val: string) => (
        <Space>
          <CodeOutlined style={{ color: '#1890ff' }} />
          <span style={{ fontWeight: 600 }}>{val}</span>
        </Space>
      )
    },
    { 
      title: '狀態', 
      dataIndex: 'status', 
      key: 'status',
      render: (val: string) => (
        <Tag color={val === 'running' ? 'success' : 'default'}>
          {val === 'running' ? '運行中' : '已停止'}
        </Tag>
      )
    },
    { 
      title: '收益率', 
      dataIndex: 'return', 
      key: 'return',
      render: (val: number) => (
        <span className={val >= 0 ? 'text-up' : 'text-down'} style={{ fontWeight: 700, fontSize: 15 }}>
          {val >= 0 ? '+' : ''}{val.toFixed(2)}%
        </span>
      )
    },
    { 
      title: '勝率', 
      dataIndex: 'winRate', 
      key: 'winRate',
      render: (val: number) => (
        <Space>
          <Progress 
            type="circle" 
            percent={val} 
            width={40}
            strokeColor={val >= 60 ? '#52c41a' : '#faad14'}
          />
          <span style={{ fontWeight: 600 }}>{val.toFixed(1)}%</span>
        </Space>
      )
    },
    { 
      title: '交易次數', 
      dataIndex: 'trades', 
      key: 'trades',
      render: (val: number) => <span style={{ fontWeight: 600 }}>{val}</span>
    },
    { 
      title: '建立日期', 
      dataIndex: 'createDate', 
      key: 'createDate' 
    },
    {
      title: '操作',
      key: 'action',
      render: () => (
        <Space>
          <Button type="link" size="small">編輯</Button>
          <Button type="link" size="small">回測</Button>
          <Button type="link" danger size="small">刪除</Button>
        </Space>
      )
    }
  ]

  // 策略表现图表
  const performanceOption = {
    title: { text: '', left: 'center' },
    tooltip: { 
      trigger: 'axis',
      backgroundColor: 'rgba(255, 255, 255, 0.95)',
      borderColor: '#e8e8e8',
      borderWidth: 1,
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
      axisLabel: { color: '#8c8c8c', formatter: '{value}%' },
      splitLine: { lineStyle: { type: 'dashed' } }
    },
    series: [
      {
        name: '均線多頭',
        type: 'line',
        data: [0, 5, 8, 12, 14, 15.8],
        smooth: true,
        lineStyle: { width: 3, color: '#667eea' },
        itemStyle: { color: '#667eea' }
      },
      {
        name: '突破策略',
        type: 'line',
        data: [0, 8, 12, 15, 19, 22.5],
        smooth: true,
        lineStyle: { width: 3, color: '#52c41a' },
        itemStyle: { color: '#52c41a' }
      }
    ]
  }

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
                <span style={{ opacity: 0.9, fontSize: 14 }}>策略總數</span>
                <RocketOutlined style={{ fontSize: 24 }} />
              </div>
              <div style={{ fontSize: 32, fontWeight: 700 }}>3</div>
              <div style={{ fontSize: 12, opacity: 0.9 }}>
                2個運行中
              </div>
            </Space>
          </Card>
        </Col>
        <Col span={6}>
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
                <span style={{ opacity: 0.9, fontSize: 14 }}>平均收益</span>
                <TrophyOutlined style={{ fontSize: 24 }} />
              </div>
              <div style={{ fontSize: 32, fontWeight: 700 }}>+18.4%</div>
              <div style={{ fontSize: 12, opacity: 0.9 }}>
                最佳策略 +22.5%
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
                <span style={{ opacity: 0.9, fontSize: 14 }}>平均胜率</span>
                <FireOutlined style={{ fontSize: 24 }} />
              </div>
              <div style={{ fontSize: 32, fontWeight: 700 }}>65.3%</div>
              <div style={{ fontSize: 12, opacity: 0.9 }}>
                交易135次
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
                <span style={{ color: '#8c8c8c', fontSize: 14 }}>运行中</span>
                <ThunderboltOutlined style={{ color: '#faad14', fontSize: 24 }} />
              </div>
              <div style={{ fontSize: 32, fontWeight: 700, color: '#262626' }}>2</div>
              <Progress 
                percent={66.7}
                strokeColor="#faad14"
                showInfo={false}
                size="small"
              />
            </Space>
          </Card>
        </Col>
      </Row>

      <Row gutter={[24, 24]} style={{ marginBottom: 24 }}>
        <Col span={24}>
          <Card 
            title={<span style={{ fontSize: 16, fontWeight: 600 }}>策略表现对比</span>}
            bordered={false}
            className="card-shadow"
            style={{ borderRadius: 16 }}
            extra={
              <Button type="primary" icon={<LineChartOutlined />} className="btn-gradient">
                查看详情
              </Button>
            }
          >
            <ReactECharts option={performanceOption} style={{ height: 320 }} />
          </Card>
        </Col>
      </Row>

      <Card 
        title={<span style={{ fontSize: 16, fontWeight: 600 }}>策略列表</span>}
        bordered={false}
        className="card-shadow"
        style={{ borderRadius: 16 }}
        extra={
          <Button type="primary" icon={<CodeOutlined />} className="btn-gradient">
            创建策略
          </Button>
        }
      >
        <Table 
          columns={columns} 
          dataSource={strategies}
          rowKey="id"
          pagination={false}
          style={{ borderRadius: 8 }}
        />
      </Card>
    </div>
  )
}
