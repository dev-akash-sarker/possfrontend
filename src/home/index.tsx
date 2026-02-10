import { Card, Flex, Spin, message } from "antd";
import { useEffect, useState } from "react";
import { Bounce, toast, ToastContainer } from "react-toastify";
interface Product {
  id?: number | string;
  _id?: string; // For MongoDB compatibility
  name: string;
  sku: string;
  price: number;
  stock_quantity: number;
}
export default function HomeCentral() {
  const [loading, setLoading] = useState(false);
  const [mydata, setMydata] = useState<Product[]>([]);

  useEffect(() => {
    const allproduct = async () => {
      try {
        setLoading(true);
        const response = await fetch(`${import.meta.env.VITE_BACKENDURL}/product/list`);

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        setMydata(data);
      } catch (error) {
        console.error("Error:", error);
      } finally {
        setLoading(false);
      }
    };

    allproduct();
  }, []);


  const handleSell = async (item: Product) => {
    try {
      const response = await fetch("http://localhost:8000/sale/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          items: [
            {
              productId: item.id || item._id, // match backend type
              quantity: 1,
            },
          ],
        }),
      });

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      toast.success(`${item.name} is sucessfull`, {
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

      const data = await response.json();
      console.log("Success:", data);
      message.success("Sale created successfully!");
    } catch (error) {
      console.error("Network Error:", error);
      message.error("Failed to create sale.");
    }
  };

  if (loading) return <Spin />;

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

      <Flex vertical={false} flex="normal" gap="large">
        {mydata.map((item, index) => (
          <Card
            key={item._id || item.id || index}
            style={{
              width: 300,
              marginBottom: 16,
              background: "#000",
              color: "#fff",
              textAlign: "center",
            }}
          >
            <h3>{item.name}</h3>
            <p>Sku: {item.sku}</p>
            <p>Price: {item.price}</p>
            <button
              style={{
                padding: "10px 16px",
                borderRadius: "3px",
                width: "100%",
                cursor: "pointer",
              }}
              onClick={() => handleSell(item)}
            >
              Sell
            </button>
          </Card>
        ))}
      </Flex>
    </>
  );
}
