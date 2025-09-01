"use client";
import { Form, Input, Button, App, Card, Typography, Divider, Space, Layout } from "antd";
import { UserOutlined, MailOutlined, LockOutlined, ArrowLeftOutlined } from "@ant-design/icons";
import { useRegisterMutation } from "../slice/api";
import Link from "next/link";

const { Title, Text } = Typography;
const { Content } = Layout;

export default function RegisterForm() {
  const [register, { isLoading }] = useRegisterMutation();
  const { message } = App.useApp();
  
  const onFinish = async (values: any) => {
    try {
      const res = await register(values).unwrap();
      message.success("Registration successful");
    } catch (err: any) {
      message.error(err.data.message || "Registration failed");
    }
  };

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Content style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
        <Card 
          style={{ 
            width: "100%", 
            maxWidth: 440, 
            boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
            borderRadius: 12,
            overflow: "hidden"
          }}
        >
          <div style={{ textAlign: "center", marginBottom: 24 }}>
            <div style={{ 
              display: "inline-flex", 
              alignItems: "center", 
              justifyContent: "center", 
              width: 60, 
              height: 60, 
              borderRadius: "50%", 
              background: "linear-gradient(135deg, #1890ff 0%, #096dd9 100%)",
              marginBottom: 16
            }}>
              <UserOutlined style={{ fontSize: 28, color: "white" }} />
            </div>
            <Title level={2} style={{ margin: 0 }}>Create Account</Title>
            <Text type="secondary">Join us to start organizing your tasks</Text>
          </div>

          <Form
            name="register"
            onFinish={onFinish}
            layout="vertical"
            size="large"
          >
            <Form.Item 
              name="name" 
              label="Full Name"
              rules={[{ required: true, message: "Please input your name!" }]}
            >
              <Input 
                prefix={<UserOutlined style={{ color: "#bfbfbf" }} />} 
                placeholder="Enter your full name" 
              />
            </Form.Item>

            <Form.Item 
              name="email" 
              label="Email Address"
              rules={[
                { required: true, message: "Please input your email!" },
                { type: "email", message: "Please enter a valid email!" }
              ]}
            >
              <Input 
                prefix={<MailOutlined style={{ color: "#bfbfbf" }} />} 
                placeholder="Enter your email" 
              />
            </Form.Item>

            <Form.Item 
              name="password" 
              label="Password"
              rules={[{ required: true, message: "Please input your password!" }]}
              help="Use at least 8 characters with a mix of letters and numbers"
            >
              <Input.Password 
                prefix={<LockOutlined style={{ color: "#bfbfbf" }} />} 
                placeholder="Create a password" 
              />
            </Form.Item>

            <Form.Item style={{ marginBottom: 16 }}>
              <Button 
                type="primary" 
                htmlType="submit" 
                loading={isLoading}
                style={{ width: "100%", height: 42 }}
              >
                {isLoading ? "Creating Account..." : "Create Account"}
              </Button>
            </Form.Item>
          </Form>

          <Divider plain>Or</Divider>
          
          <div style={{ textAlign: "center", marginTop: 24 }}>
            <Text type="secondary">Already have an account? </Text>
            <Link href="/login" style={{ fontWeight: 500 }}>Sign in here</Link>
          </div>
          
          <div style={{ marginTop: 20, textAlign: "center" }}>
            <Link href="/">
              <Button type="text" icon={<ArrowLeftOutlined />}>
                Back to Home
              </Button>
            </Link>
          </div>
        </Card>
      </Content>
    </Layout>
  );
}