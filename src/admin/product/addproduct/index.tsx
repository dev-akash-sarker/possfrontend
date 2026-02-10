import { useEffect, useCallback } from "react";
import { Button, Form, Input, InputNumber } from "antd";
import { Bounce, ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function Addproduct() {
  const [form] = Form.useForm();

  // Generate 4-character alphanumeric SKU
  const generateSKU = useCallback(() => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let result = "";
    for (let i = 0; i < 4; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }, []);

  // Set initial SKU when the component loads
  useEffect(() => {
    form.setFieldsValue({
      sku: generateSKU(),
    });
  }, [form, generateSKU]);

  const onFinish = async (values: {
    name: string;
    sku: string;
    price: number;
    stock_quantity: number;
  }) => {
    try {
      const response = await fetch(`${import.meta.env.VITE_BACKENDURL}/product/create`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (response.ok) {
        console.log("Success:", await response.json());
        form.resetFields();
        form.setFieldsValue({ sku: generateSKU() });

        toast.success("Product added!", {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "light",
          transition: Bounce,
        });
      } else {
        toast.error("Failed to add product!", {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "light",
          transition: Bounce,
        });
      }
    } catch (error) {
      toast.error("Network error!", {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        transition: Bounce,
      });
      console.error("Network Error:", error);
    }
  };

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Bounce}
      />

      <Form
        form={form} // ✅ THIS FIXES SKU NOT SHOWING
        name="product"
        style={{ maxWidth: 360 }}
        onFinish={onFinish}
        layout="vertical"
      >
        <Form.Item
          label="Title"
          name="name"
          rules={[{ required: true, message: "Please enter product name" }]}
        >
          <Input placeholder="Enter title" />
        </Form.Item>

        <Form.Item label="SKU" name="sku" rules={[{ required: true }]}>
          <Input
            placeholder="SKU"
            readOnly
            style={{ backgroundColor: "#f5f5f5" }}
          />
        </Form.Item>

        <Form.Item
          label="Price"
          name="price"
          rules={[{ required: true, message: "Price is required" }]}
        >
          <InputNumber
            min={0}
            style={{ width: "100%" }}
            placeholder="0.00"
            prefix="৳"
          />
        </Form.Item>

        <Form.Item
          label="Stock Quantity"
          name="stock_quantity"
          rules={[{ required: true, message: "Quantity is required" }]}
        >
          <InputNumber
            min={0}
            style={{ width: "100%" }}
            placeholder="Enter amount"
            prefix="৳"
          />
        </Form.Item>

        <Form.Item>
          <Button block type="primary" htmlType="submit" size="large">
            Add Product
          </Button>
        </Form.Item>
      </Form>
    </>
  );
}
