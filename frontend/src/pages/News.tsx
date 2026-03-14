import { Card, List, Tag, Space, Row, Col, Tabs, Input, Avatar } from 'antd'
import { 
  FileTextOutlined, 
  FireOutlined, 
  RiseOutlined, 
  FallOutlined,
  TrophyOutlined,
  SearchOutlined,
  ClockCircleOutlined
} from '@ant-design/icons'

const { Search } = Input

export default function News() {
  // 新聞數據
  const allNews = [
    {
      id: 1,
      title: '台積電宣佚3nm製程量產，預計Q2貢獻營收',
      summary: '台積電今日宣佚其3奈米製程已正式進入量產階段，預計將在第二季度為公司帶來顯著營收貢獻...',
      source: '經濟日報',
      category: 'tech',
      tags: ['台積電', '半導體', '製程'],
      publishTime: '2小时前',
      important: true,
      sentiment: 'positive'
    },
    {
      id: 2,
      title: '台股今日收漲0.71%，突破17,850點關卡',
      summary: '台股今日表現強勁，加權指數上漲125.5點，收在17,850點，成交量達3,250億元...',
      source: '工商時報',
      category: 'market',
      tags: ['大盤', '指數', '成交量'],
      publishTime: '3小时前',
      important: true,
      sentiment: 'positive'
    },
    {
      id: 3,
      title: '聯發科Q1財報超預期，股價漲幅達2.89%',
      summary: '聯發科公佈第一季度財報，營收和獲利均超過市場預期，帶動股價強勁上漲...',
      source: '自由財經',
      category: 'company',
      tags: ['聯發科', '財報', '業績'],
      publishTime: '5小时前',
      important: false,
      sentiment: 'positive'
    },
    {
      id: 4,
      title: '美聯儲暗示可能暫停升息，全球股市反彈',
      summary: '美國聯準會主席鮑威爾在最新演講中暗示可能暫停升息步伐，引發全球股市普遍上漲...',
      source: 'Bloomberg',
      category: 'global',
      tags: ['美聯儲', '升息', '全球市場'],
      publishTime: '8小时前',
      important: true,
      sentiment: 'positive'
    },
    {
      id: 5,
      title: '鴻海積極佈局電動車產業，與多家車廠洽談合作',
      summary: '鴻海科技集團宣佈將加大在電動車領域的投資，目前正與多家國際知名車廠洽談合作事宜...',
      source: '經濟日報',
      category: 'company',
      tags: ['鴻海', '電動車', '合作'],
      publishTime: '10小时前',
      important: false,
      sentiment: 'positive'
    },
    {
      id: 6,
      title: '金管會發佈新規，加強對高頻交易的監管',
      summary: '金融監督管理委員會今日發佈新的監管規範，要求加強對高頻交易行為的監控和管理...',
      source: '中央社',
      category: 'policy',
      tags: ['金管會', '監管', '高頻交易'],
      publishTime: '1天前',
      important: false,
      sentiment: 'neutral'
    },
  ]

  const techNews = allNews.filter(n => n.category === 'tech')
  const marketNews = allNews.filter(n => n.category === 'market')
  const importantNews = allNews.filter(n => n.important)

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return '#52c41a'
      case 'negative': return '#f5222d'
      default: return '#8c8c8c'
    }
  }

  const getSentimentIcon = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return <RiseOutlined />
      case 'negative': return <FallOutlined />
      default: return <FileTextOutlined />
    }
  }

  const renderNews = (news: any[]) => (
    <List
      itemLayout="vertical"
      size="large"
      dataSource={news}
      renderItem={(item: any) => (
        <List.Item
          key={item.id}
          style={{
            padding: '20px',
            marginBottom: '16px',
            background: '#fff',
            borderRadius: '12px',
            border: '1px solid #f0f0f0',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
          }}
          className="card-hover"
        >
          <List.Item.Meta
            avatar={
              <Avatar 
                size={48}
                style={{ 
                  background: getSentimentColor(item.sentiment),
                  fontSize: 20
                }}
                icon={getSentimentIcon(item.sentiment)}
              />
            }
            title={
              <Space direction="vertical" size={8} style={{ width: '100%' }}>
                <Space>
                  {item.important && (
                    <Tag color="red" icon={<FireOutlined />}>
                      重要
                    </Tag>
                  )}
                  <span style={{ 
                    fontSize: 16, 
                    fontWeight: 600,
                    color: '#262626'
                  }}>
                    {item.title}
                  </span>
                </Space>
              </Space>
            }
            description={
              <Space direction="vertical" size={12} style={{ width: '100%', marginTop: 8 }}>
                <div style={{ color: '#595959', fontSize: 14, lineHeight: 1.6 }}>
                  {item.summary}
                </div>
                <Space size={8} wrap>
                  {item.tags.map((tag: string) => (
                    <Tag key={tag} style={{ borderRadius: 4 }}>
                      {tag}
                    </Tag>
                  ))}
                </Space>
                <Space size={16} style={{ color: '#8c8c8c', fontSize: 12 }}>
                  <span>
                    <FileTextOutlined /> {item.source}
                  </span>
                  <span>
                    <ClockCircleOutlined /> {item.publishTime}
                  </span>
                </Space>
              </Space>
            }
          />
        </List.Item>
      )}
    />
  )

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
                <span style={{ opacity: 0.9, fontSize: 14 }}>今日資訊</span>
                <FileTextOutlined style={{ fontSize: 24 }} />
              </div>
              <div style={{ fontSize: 32, fontWeight: 700 }}>{allNews.length}</div>
              <div style={{ fontSize: 12, opacity: 0.9 }}>
                即時更新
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
                <span style={{ opacity: 0.9, fontSize: 14 }}>重要新聞</span>
                <FireOutlined style={{ fontSize: 24 }} />
              </div>
              <div style={{ fontSize: 32, fontWeight: 700 }}>{importantNews.length}</div>
              <div style={{ fontSize: 12, opacity: 0.9 }}>
                高度關注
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
                <span style={{ opacity: 0.9, fontSize: 14 }}>利多消息</span>
                <RiseOutlined style={{ fontSize: 24 }} />
              </div>
              <div style={{ fontSize: 32, fontWeight: 700 }}>
                {allNews.filter(n => n.sentiment === 'positive').length}
              </div>
              <div style={{ fontSize: 12, opacity: 0.9 }}>
                正面情緒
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
                <span style={{ color: '#8c8c8c', fontSize: 14 }}>科技类</span>
                <TrophyOutlined style={{ color: '#1890ff', fontSize: 24 }} />
              </div>
              <div style={{ fontSize: 32, fontWeight: 700, color: '#262626' }}>
                {techNews.length}
              </div>
              <div style={{ fontSize: 12, color: '#8c8c8c' }}>
                科技新闻
              </div>
            </Space>
          </Card>
        </Col>
      </Row>

      <Card 
        bordered={false}
        className="card-shadow"
        style={{ borderRadius: 16 }}
      >
        <Space direction="vertical" size={24} style={{ width: '100%' }}>
          <Search
            placeholder="搜索新闻关键词..."
            size="large"
            prefix={<SearchOutlined />}
            style={{ borderRadius: 8 }}
            enterButton={
              <span style={{ fontWeight: 600 }}>搜索</span>
            }
          />

          <Tabs
            items={[
              {
                key: 'all',
                label: (
                  <span style={{ fontWeight: 600 }}>
                    <FileTextOutlined /> 全部资讯 ({allNews.length})
                  </span>
                ),
                children: renderNews(allNews),
              },
              {
                key: 'important',
                label: (
                  <span style={{ fontWeight: 600 }}>
                    <FireOutlined /> 重要新闻 ({importantNews.length})
                  </span>
                ),
                children: renderNews(importantNews),
              },
              {
                key: 'market',
                label: (
                  <span style={{ fontWeight: 600 }}>
                    <RiseOutlined /> 市场动态 ({marketNews.length})
                  </span>
                ),
                children: renderNews(marketNews),
              },
              {
                key: 'tech',
                label: (
                  <span style={{ fontWeight: 600 }}>
                    <TrophyOutlined /> 科技新闻 ({techNews.length})
                  </span>
                ),
                children: renderNews(techNews),
              },
            ]}
          />
        </Space>
      </Card>
    </div>
  )
}
