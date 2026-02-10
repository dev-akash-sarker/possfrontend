import { LockOutlined, UserOutlined, MailOutlined } from "@ant-design/icons";
import { Button, Checkbox, Flex, Form, Input, Spin } from "antd";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

function AdminRegistration() {
  const navigate = useNavigate();
  const [adminExists, setAdminExists] = useState<boolean | null>(null);
  useEffect(() => {
    // Check the backend on page load
    fetch(`${import.meta.env.VITE_BACKENDURL}/auth/admin-exists`)
      .then((res) => res.json())
      .then((data) => {
        if (data.exists === true) {
          // 2. If admin exists, redirect to signin page
          navigate("/admin/signin", { replace: true });
        }
        setAdminExists(data.exists);
      });
  }, [navigate]);
  const onFinish = async (values: {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    remember?: boolean;
  }) => {
    try {
      const response = await fetch("http://localhost:8000/auth/admin/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });

      if (response.ok) {
        const data = await response.json();
        console.log("Success:", data);
        // Optional: Redirect user or show success message
      } else {
        console.error("Server Error:", response.statusText);
      }
    } catch (error) {
      console.error("Network Error:", error);
    }
  };

  return (
    <>
      <Flex justify="center" align="center" style={{ minHeight: "100vh" }}>
        {adminExists === null && <Spin size="large" />}
        {adminExists === false && (
          <>
            <Form
              name="signup"
              initialValues={{ remember: true }}
              style={{ maxWidth: 360 }}
              onFinish={onFinish}
            >
              <Form.Item
                name="firstName"
                rules={[
                  { required: true, message: "Please enter your Firstname!" },
                ]}
              >
                <Input
                  prefix={<UserOutlined />}
                  placeholder="Enter your firstname"
                />
              </Form.Item>
              <Form.Item
                name="lastName"
                rules={[
                  { required: true, message: "Please input your lastname!" },
                ]}
              >
                <Input
                  prefix={<UserOutlined />}
                  placeholder="Enter your lastname"
                />
              </Form.Item>
              <Form.Item
                name="email"
                rules={[
                  {
                    type: "email",
                    required: true,
                    message: "Please input your email!",
                  },
                ]}
              >
                <Input
                  prefix={<MailOutlined />}
                  placeholder="Enter your email"
                />
              </Form.Item>
              <Form.Item
                name="password"
                rules={[
                  { required: true, message: "Please input your Password!" },
                ]}
              >
                <Input
                  prefix={<LockOutlined />}
                  type="password"
                  placeholder="Password"
                />
              </Form.Item>
              <Form.Item>
                <Flex justify="space-between" align="center">
                  <Form.Item name="remember" valuePropName="checked" noStyle>
                    <Checkbox>Remember me</Checkbox>
                  </Form.Item>
                  <a href="">Forgot password</a>
                </Flex>
              </Form.Item>

              <Form.Item>
                <Button block type="primary" htmlType="submit">
                  Signup Now
                </Button>
                or <a href="">If you have account! signin</a>
              </Form.Item>
            </Form>
          </>
        )}
      </Flex>
    </>
  );
}

export default AdminRegistration;
