import React, { useState } from "react";
import { Form, Input, Button, Card, Checkbox } from "antd";
import { Snackbar, Alert } from "@mui/material";
import { FaEnvelope, FaLock, FaEye, FaEyeSlash } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import Header from '../components/Header'
const LoginForm = ({loginUser}) => {
  const [form] = Form.useForm();
  const [open, setOpen] = useState(false);
  const [alertData, setAlertData] = useState({ type: "success", message: "" });

  const onFinish = (values) => {
    console.log("✅ Login Success:", values);
    setAlertData({ type: "success", message: "Login successful!" });
    setOpen(true);
    
    // Yahan authentication logic add karoge
  };

  const onFinishFailed = () => {
    setAlertData({ type: "error", message: "Please fill all required fields!" });
    setOpen(true);
  };

  const handleGoogleSignIn = () => {
    console.log("Google Sign In clicked");
    setAlertData({ type: "info", message: "Google Sign In coming soon!" });
    setOpen(true);
  };

  return (
  <>
  <Header/>
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-3">
      <Card className="w-full max-w-sm rounded-2xl shadow-lg border-0 p-4">
        {/* Header */}
        <div className="mb-4 text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-0.5">Welcome Back</h1>
          <p className="text-gray-500 text-xs">Log in to your account to continue</p>
        </div>

        {/* Form */}
        <Form
          form={form}
          name="login"
          layout="vertical"
          onFinish={loginUser}
          onFinishFailed={onFinishFailed}
          autoComplete="off"
          initialValues={{ remember: true }}
        >
          {/* Email */}
          <Form.Item
            label={<span className="text-gray-900 font-medium text-xs">Email Address</span>}
            name="email"
            rules={[
              { required: true, message: "Please input your email!" },
              { type: "email", message: "Please enter a valid email!" }
            ]}
            className="mb-2"
          >
            <Input
              prefix={<FaEnvelope className="text-gray-400 text-sm" />}
              type="email"
              placeholder="you@example.com"
              className="h-9 rounded-lg text-sm"
            />
          </Form.Item>

          {/* Password */}
          <Form.Item
            label={<span className="text-gray-900 font-medium text-xs">Password</span>}
            name="password"
            rules={[{ required: true, message: "Please input your password!" }]}
            className="mb-2"
          >
            <Input.Password
              prefix={<FaLock className="text-gray-400 text-sm" />}
              placeholder="Enter your password"
              className="h-9 rounded-lg text-sm"
              iconRender={(visible) => (visible ? <FaEye className="text-gray-400 text-sm" /> : <FaEyeSlash className="text-gray-400 text-sm" />)}
            />
          </Form.Item>

          {/* Remember Me & Forgot Password */}
          <div className="flex items-center justify-between mb-3">
            <Form.Item name="remember" valuePropName="checked" className="mb-0">
              <Checkbox className="text-xs text-gray-600">
                <span className="text-xs">Remember me</span>
              </Checkbox>
            </Form.Item>
            <a href="#" className="text-xs text-blue-600 hover:underline">
              Forgot password?
            </a>
          </div>

          {/* Submit Button */}
          <Form.Item className="mb-0">
            <Button
              type="primary"
              htmlType="submit"
              className="w-full h-9 text-white font-semibold rounded-lg text-sm"
              style={{ background: '#000', borderColor: '#000' }}
              onMouseEnter={(e) => e.target.style.background = '#1f2937'}
              onMouseLeave={(e) => e.target.style.background = '#000'}
            >
              Log In
            </Button>
          </Form.Item>
        </Form>

        {/* Divider */}
        <div className="flex items-center gap-2 my-3">
          <div className="h-px bg-gray-300 flex-1"></div>
          <span className="text-gray-500 text-[10px] uppercase">Or continue with</span>
          <div className="h-px bg-gray-300 flex-1"></div>
        </div>

        {/* Google Sign In Button */}
        <button 
          type="button"
          onClick={handleGoogleSignIn}
          className="w-full h-9 flex items-center justify-center gap-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
        >
          <FcGoogle className="text-lg" />
          <span className="text-gray-700 font-medium text-xs">Continue with Google</span>
        </button>

        {/* Footer */}
        <div className="text-center mt-3">
          <p className="text-gray-600 text-xs">
            Don't have an account?{" "}
            <a href="#" className="text-black font-semibold hover:underline cursor-pointer">
              Sign up
            </a>
          </p>
        </div>
      </Card>

      {/* Alert Snackbar */}
      <Snackbar
        open={open}
        autoHideDuration={3000}
        onClose={() => setOpen(false)}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
        sx={{
          top: "24px !important",
          right: "24px !important",
        }}
      >
        <Alert
          severity={alertData.type}
          onClose={() => setOpen(false)}
          variant="filled"
          sx={{
            fontWeight: 600,
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
            borderRadius: "8px",
            minWidth: "300px"
          }}
        >
          {alertData.message}
        </Alert>
      </Snackbar>
    </div>
  </>

  );
};

export default LoginForm;