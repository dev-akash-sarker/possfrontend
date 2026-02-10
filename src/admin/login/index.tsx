import { LockOutlined, MailOutlined } from "@ant-design/icons";
import { Button, Checkbox, Flex, Form, Input } from "antd";
import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { LoginContext } from "../../hooks/Contextapijs/loginprovider";

interface LoginData {
  accessToken: string;
  refreshToken: string;
}
function AdminLogin() {
 const [logindata, setLogindata] = useState<LoginData | null>(null);
  const navigate = useNavigate();
  const { accessToken, refreshToken, updateLogin } = useContext(LoginContext);
  const onFinish = async (values: {
    email: string;
    password: string;
    remember?: boolean;
  }) => {
    try {
      const response = await fetch(`${import.meta.env.VITE_BACKENDURL}/auth/admin/signin`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });

      if (response.ok) {
        const data = await response.json();
        console.log("Success:", data);
        setLogindata(data);
        navigate("/admin");
        // Optional: Redirect user or show success message

        //
      } else {
        console.error("Server Error:", response.statusText);
      }
    } catch (error) {
      console.error("Network Error:", error);
    }
  };

  useEffect(() => {
    if (logindata && (accessToken === "" || refreshToken === "")) {
      updateLogin(logindata);
    }
  }, [accessToken, logindata, refreshToken, updateLogin]);


  return (
    <>
      <Flex justify="center" align="center" style={{ minHeight: "100vh" }}>
        <Form
          name="login"
          initialValues={{ remember: true }}
          style={{ maxWidth: 360 }}
          onFinish={onFinish}
        >
          <Form.Item
            name="email"
            rules={[
              {
                type: "email",
                required: true,
                message: "Please input your Username!",
              },
            ]}
          >
            <Input prefix={<MailOutlined />} placeholder="Enter your email" />
          </Form.Item>
          <Form.Item
            name="password"
            rules={[{ required: true, message: "Please input your Password!" }]}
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
              Log in
            </Button>
            or <a href="">Register now!</a>
          </Form.Item>
        </Form>
      </Flex>
    </>
  );
}

export default AdminLogin;
