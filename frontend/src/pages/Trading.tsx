import { useState } from 'react'
import { Row, Col, Card, Form, Input, Select, InputNumber, Button, Table, Tag, message, Space } from 'antd'
import { RiseOutlined, FallOutlined, ThunderboltFilled, DollarOutlined, LineChartOutlined } from '@ant-design/icons'
import { tradingAPI } from '../services/api'

export default function Trading() {
  const [form] = Form.useForm()
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (values: any) => {
    setLoading(true)
    try {
      await tradingAPI.placeOrder(values)
      message.success('下單成功')
      form.resetFields()
    } catch (error) {
      message.error('下單失敗')
    } finally {
      setLoading(false)
    }
  }

  // 最近訂單
  const recentOrders = [
    { id: 1, symbol: '2330', side: 'buy', quantity: 100, price: 595.0, status: 'filled' },
    { id: 2, symbol: '2317', side: 'sell', quantity: 200, price: 108.5, status: 'pending' },
  ]

  const columns = [
    { title: '代碼', dataIndex: 'symbol', key: 'symbol' },
    { 
      title: '方向', 
      dataIndex: 'side', 
      key: 'side',
      render: (val: string) => (
        <Tag color={val === 'buy' ? 'red' : 'green'}>
          {val === 'buy' ? '買入' : '賣出'}
        </Tag>
      )
    },
    { title: '數量', dataIndex: 'quantity', key: 'quantity' },
    { 
      title: '價格', 
      dataIndex: 'price', 
      key: 'price',
      render: (val: number) => `$${val.toFixed(2)}`
    },
    { 
      title: '狀態', 
      dataIndex: 'status', 
      key: 'status',
      render: (val: string) => {
        const statusMap: any = {
          pending: { text: '待成交', color: 'processing' },
          filled: { text: '已成交', color: 'success' },
          cancelled: { text: '已取消', color: 'default' },
        }
        return <Tag color={statusMap[val].color}>{statusMap[val].text}</Tag>
      }
    },
  ]

  return (
    <div>
      <Row gutter={[24, 24]}>
        <Col span={8}>
          <Card 
            title={
              <Space>
                <ThunderboltFilled style={{ color: '#faad14' }} />
                <span style={{ fontSize: 16, fontWeight: 600 }}>快速下單</span>
              </Space>
            }
            bordered={false}
            className="card-shadow"
            style={{ borderRadius: 16 }}
          >
            <Form form={form} layout="vertical" onFinish={handleSubmit}>
              <Form.Item 
                label={<span style={{ fontWeight: 600 }}>股票代碼</span>}
                name="symbol" 
                rules={[{ required: true, message: '請輸入股票代碼' }]}
              >
                <Input 
                  placeholder="例如: 2330" 
                  size="large"
                  prefix={<LineChartOutlined style={{ color: '#8c8c8c' }} />}
                  style={{ borderRadius: 8 }}
                />
              </Form.Item>

              <Form.Item 
                label={<span style={{ fontWeight: 600 }}>商品類型</span>}
                name="product_type" 
                initialValue="stock"
                rules={[{ required: true }]}
              >
                <Select size="large" style={{ borderRadius: 8 }}>
                  <Select.Option value="stock">📈 股票</Select.Option>
                  <Select.Option value="futures">📊 期貨</Select.Option>
                </Select>
              </Form.Item>

              <Form.Item 
                label={<span style={{ fontWeight: 600 }}>訂單類型</span>}
                name="order_type" 
                initialValue="limit"
                rules={[{ required: true }]}
              >
                <Select size="large" style={{ borderRadius: 8 }}>
                  <Select.Option value="market">⚡ 市價單</Select.Option>
                  <Select.Option value="limit">🎯 限價單</Select.Option>
                  <Select.Option value="stop">🛡️ 停損單</Select.Option>
                </Select>
              </Form.Item>

              <Form.Item 
                label={<span style={{ fontWeight: 600 }}>買賣方向</span>}
                name="side" 
                initialValue="buy"
                rules={[{ required: true }]}
              >
                <Select size="large" style={{ borderRadius: 8 }}>
                  <Select.Option value="buy">
                    <RiseOutlined style={{ color: '#cf1322' }} /> 買入
                  </Select.Option>
                  <Select.Option value="sell">
                    <FallOutlined style={{ color: '#52c41a' }} /> 賣出
                  </Select.Option>
                </Select>
              </Form.Item>

              <Form.Item 
                label={<span style={{ fontWeight: 600 }}>數量</span>}
                name="quantity" 
                rules={[{ required: true, message: '請輸入數量' }]}
              >
                <InputNumber 
                  min={1} 
                  style={{ width: '100%', borderRadius: 8 }} 
                  size="large"
                  placeholder="張數或口數"
                />
              </Form.Item>

              <Form.Item 
                label={<span style={{ fontWeight: 600 }}>價格</span>}
                name="price"
              >
                <InputNumber 
                  min={0} 
                  step={0.01}
                  style={{ width: '100%', borderRadius: 8 }} 
                  size="large"
                  placeholder="限價單需填寫"
                  prefix={<DollarOutlined />}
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
                    height: 50,
                    borderRadius: 8,
                    fontSize: 16,
                    fontWeight: 700,
                    marginTop: 12
                  }}
                >
                  確認下單
                </Button>
              </Form.Item>
            </Form>
          </Card>
        </Col>

        <Col span={16}>
          <Card 
            title={<span style={{ fontSize: 16, fontWeight: 600 }}>即時報價</span>}
            bordered={false} 
            className="card-shadow"
            style={{ marginBottom: 24, borderRadius: 16 }}
          >
            <Row gutter={[24, 16]}>
              <Col span={8}>
                <div style={{ 
                  padding: '20px', 
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  borderRadius: 12,
                  color: 'white'
                }}>
                  <div style={{ fontSize: 12, opacity: 0.8, marginBottom: 8 }}>最新價</div>
                  <div style={{ fontSize: 32, fontWeight: 700 }}>595.0</div>
                  <div style={{ fontSize: 12, opacity: 0.9, marginTop: 4 }}>NT$</div>
                </div>
              </Col>
              <Col span={8}>
                <div style={{ 
                  padding: '20px', 
                  background: 'linear-gradient(135deg, #f5222d 0%, #ff4d4f 100%)',
                  borderRadius: 12,
                  color: 'white'
                }}>
                  <div style={{ fontSize: 12, opacity: 0.8, marginBottom: 8 }}>漲跌</div>
                  <div style={{ fontSize: 32, fontWeight: 700 }}>+12.5</div>
                  <div style={{ fontSize: 12, opacity: 0.9, marginTop: 4 }}>NT$</div>
                </div>
              </Col>
              <Col span={8}>
                <div style={{ 
                  padding: '20px', 
                  background: 'linear-gradient(135deg, #52c41a 0%, #73d13d 100%)',
                  borderRadius: 12,
                  color: 'white'
                }}>
                  <div style={{ fontSize: 12, opacity: 0.8, marginBottom: 8 }}>漲跌幅</div>
                  <div style={{ fontSize: 32, fontWeight: 700 }}>+2.15%</div>
                  <div style={{ fontSize: 12, opacity: 0.9, marginTop: 4 }}>Taiwan Stock</div>
                </div>
              </Col>
            </Row>
          </Card>

          <Card 
            title={<span style={{ fontSize: 16, fontWeight: 600 }}>最近訂單</span>}
            bordered={false}
            className="card-shadow"
            style={{ borderRadius: 16 }}
          >
            <Table 
              columns={columns} 
              dataSource={recentOrders}
              rowKey="id"
              pagination={false}
              style={{ borderRadius: 8 }}
            />
          </Card>
        </Col>
      </Row>
    </div>
  )
}
