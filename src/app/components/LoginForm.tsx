"use client";
import { Form, Input, Button, Card, Typography, Divider, Layout, App } from "antd";
import { useLoginMutation } from "../slice/api";
import { useRouter } from "next/navigation";
import {  
  LockOutlined, 
  ArrowLeftOutlined, 
  LoginOutlined,
  MailOutlined 
} from "@ant-design/icons";
import Link from "next/link";

const { Title, Text } = Typography;
const { Content } = Layout;

export default function LoginForm() {
  const [login, { isLoading }] = useLoginMutation();
  const router = useRouter();
  const [form] = Form.useForm();
  const { message } = App.useApp();
  const onFinish = async (values: any) => {
    try {
      const res = await login(values).unwrap();
      localStorage.setItem("token", res.token);
      message.success(res.message);
      router.push("/dashboard");
    } catch (err: any) {
      message.error(err.data?.message || "Login failed");
    }
  };

  return (
    <Layout style={{ 
      minHeight: "100vh", 
      padding: "20px"
    }}>
      <Content style={{ 
        display: "flex", 
        justifyContent: "center", 
        alignItems: "center" 
      }}>
        <Card 
          style={{ 
            width: "100%", 
            maxWidth: 440,
            boxShadow: "0 10px 30px rgba(0, 0, 0, 0.1)",
            borderRadius: 12,
            overflow: "hidden"
          }}
        >
          <div style={{ textAlign: "center", marginBottom: 30 }}>
            <div style={{ 
              display: "inline-flex", 
              alignItems: "center", 
              justifyContent: "center", 
              width: 70, 
              height: 70, 
              borderRadius: "50%", 
              background: "linear-gradient(135deg, #1890ff 0%, #096dd9 100%)",
              marginBottom: 16
            }}>
              <LoginOutlined style={{ fontSize: 30, color: "white" }} />
            </div>
            <Title level={2} style={{ margin: 0, color: "#262626" }}>Welcome Back</Title>
            <Text type="secondary">Sign in to continue to your dashboard</Text>
          </div>

          <Form
            form={form}
            name="login"
            onFinish={onFinish}
            layout="vertical"
            size="large"
            autoComplete="off"
          >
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
                placeholder="Enter your email address" 
              />
            </Form.Item>

            <Form.Item 
              name="password" 
              label="Password"
              rules={[{ required: true, message: "Please input your password!" }]}
            >
              <Input.Password 
                prefix={<LockOutlined style={{ color: "#bfbfbf" }} />} 
                placeholder="Enter your password" 
              />
            </Form.Item>

            <Form.Item style={{ marginBottom: 16 }}>
              <Button 
                type="primary" 
                htmlType="submit" 
                loading={isLoading}
                style={{ width: "100%", height: 42, fontWeight: 500 }}
                icon={<LoginOutlined />}
              >
                {isLoading ? "Signing in..." : "Sign In"}
              </Button>
            </Form.Item>
          </Form>

          <div style={{ textAlign: "center", marginTop: 24 }}>
            <Text type="secondary">Don't have an account? </Text>
            <Link href="/register" style={{ fontWeight: 500 }}>Create one here</Link>
          </div>
          
          <Divider style={{ margin: "24px 0" }}>Or</Divider>
          
          <div style={{ textAlign: "center" }}>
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