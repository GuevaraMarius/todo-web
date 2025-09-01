"use client";
import Link from "next/link";
import { Button, Space, Typography, Card, Row, Col, Layout, Avatar, Divider } from "antd";
import { UserOutlined, CheckCircleOutlined, TeamOutlined, RocketOutlined } from '@ant-design/icons';

const { Header, Content, Footer } = Layout;
const { Title, Text, Paragraph } = Typography;

export default function Home() {
  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ 
        background: '#fff', 
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)', 
        padding: '0 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <Title level={3} style={{ margin: 0, color: '#1890ff' }}>Todo App</Title>
        </div>
        <Space>
          <Link href="/login">
            <Button type="text">Login</Button>
          </Link>
          <Link href="/register">
            <Button type="primary">Register</Button>
          </Link>
        </Space>
      </Header>
      
      <Content style={{ padding: '0 24px' }}>
        {/* Hero Section */}
        <Row justify="center" align="middle" style={{ padding: '40px 0', textAlign: 'center' }}>
          <Col span={16}>
            <Title level={1} style={{ fontSize: '48px', marginBottom: '16px' }}>
              Organize Your Life with Ease
            </Title>
            <Paragraph style={{ fontSize: '18px', color: '#666', marginBottom: '32px' }}>
              The simplest way to stay organized and productive. Manage your tasks, set priorities, 
              and achieve your goals with our intuitive todo app.
            </Paragraph>
            <Space size="large">
              <Link href="/login">
                <Button type="primary" size="large">Get Started</Button>
              </Link>
              <Link href="/register">
                <Button size="large">Create Account</Button>
              </Link>
            </Space>
          </Col>
        </Row>
        
        {/* Features Section */}
        <Divider />
        <Title level={2} style={{ textAlign: 'center', marginBottom: '48px' }}>Why Choose Our Todo App</Title>
        <Row gutter={[32, 32]} style={{ marginBottom: '64px' }}>
          <Col xs={24} sm={12} md={8}>
            <Card hoverable style={{ textAlign: 'center', height: '100%' }}>
              <div style={{ fontSize: '48px', color: '#1890ff', marginBottom: '16px' }}>
                <CheckCircleOutlined />
              </div>
              <Title level={3}>Simple & Intuitive</Title>
              <Text>
                Easy-to-use interface that helps you focus on what matters most - getting things done.
              </Text>
            </Card>
          </Col>
          <Col xs={24} sm={12} md={8}>
            <Card hoverable style={{ textAlign: 'center', height: '100%' }}>
              <div style={{ fontSize: '48px', color: '#52c41a', marginBottom: '16px' }}>
                <TeamOutlined />
              </div>
              <Title level={3}>Collaborate</Title>
              <Text>
                Share tasks and lists with others to work together on projects and achieve common goals.
              </Text>
            </Card>
          </Col>
          <Col xs={24} sm={12} md={8}>
            <Card hoverable style={{ textAlign: 'center', height: '100%' }}>
              <div style={{ fontSize: '48px', color: '#faad14', marginBottom: '16px' }}>
                <RocketOutlined />
              </div>
              <Title level={3}>Boost Productivity</Title>
              <Text>
                Prioritize tasks, set deadlines, and track progress to maximize your efficiency.
              </Text>
            </Card>
          </Col>
        </Row>
        
        {/* CTA Section */}
        <Row justify="center" style={{ 
          background: 'linear-gradient(135deg, #1890ff 0%, #096dd9 100%)', 
          padding: '60px 24px', 
          borderRadius: '8px',
          marginBottom: '64px',
          color: 'white',
          textAlign: 'center'
        }}>
          <Col span={16}>
            <Title level={2} style={{ color: 'white' }}>Ready to Get Organized?</Title>
            <Paragraph style={{ color: 'rgba(255,255,255,0.9)', fontSize: '18px', marginBottom: '32px' }}>
              Join thousands of users who are already managing their tasks efficiently with our app.
            </Paragraph>
            <Space size="large">
              <Link href="/login">
                <Button size="large" style={{ background: 'white', color: '#1890ff' }}>Sign In</Button>
              </Link>
              <Link href="/register">
                <Button size="large" type="primary" ghost>Create Account</Button>
              </Link>
            </Space>
          </Col>
        </Row>
      </Content>
      
      <Footer style={{ textAlign: 'center', padding: '24px' }}>
        <Text type="secondary">© {new Date().getFullYear()} Todo App. All rights reserved.</Text>
      </Footer>
    </Layout>
  );
}