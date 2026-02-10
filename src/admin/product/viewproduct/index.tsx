import React, { useEffect, useState } from "react";
import { Space, Table } from "antd";
import type { TableProps } from "antd";
import { Bounce, toast, ToastContainer } from "react-toastify";

interface DataType {
  key: string;
  name: string;
  sku: string;
  price: number;
  stock_quantity: number;
}

const columns: TableProps<DataType>["columns"] = [
  {
    title: "Name",
    dataIndex: "name",
    key: "name",
    render: (text) => <a>{text}</a>,
  },
  {
    title: "SKU",
    dataIndex: "sku",
    key: "sku",
  },
  {
    title: "Price",
    dataIndex: "price",
    key: "price",
    render: (price: number) => `৳${price.toFixed(2)}`,
  },
  {
    title: "Stock Quantity",
    dataIndex: "stock_quantity",
    key: "stock_quantity",
  },
  {
    title: "Action",
    key: "action",
    render: (_, record) => {
      function handleDelete() {
        fetch(`http://localhost:8000/product/delete/${record.key}`, {
          method: "DELETE", // Specify the HTTP method
        })
          .then((response) => {
            // Check if the request was successful (e.g., status 200 OK or 204 No Content)
            if (!response.ok) {
              throw new Error(
                "Network response was not ok: " + response.statusText,
              );
            }
            // Often, a DELETE request returns no content (204 No Content),
            // so we might not need to parse a response body.
            // If the API returns JSON, you would use response.json() here.

            toast.success("Delete successful", {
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
          })
          .catch((error) => {
            console.error(
              "There has been a problem with your fetch operation:",
              error,
            );
          });
      }
      return (
        <>
          <Space size="middle">
            <a>Edit</a>
            <a onClick={() => handleDelete()}>Delete</a>
          </Space>
        </>
      );
    },
  },
];

const ViewProduct: React.FC = () => {
  const [products, setProducts] = useState<DataType[]>([]);
  const [loading, setLoading] = useState(false);

  const listproducts = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        `${import.meta.env.VITE_BACKENDURL}/product/list`,
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log(data);

      // Map backend data to AntD table format
      const formattedData: DataType[] = data.map(
        (item: {
          _id: number;
          id?: number;
          name: string;
          sku: string;
          price: number;
          stock_quantity: number;
        }) => ({
          key: item._id || item.id || item.sku, // use unique identifier
          name: item.name,
          sku: item.sku,
          price: Number(item.price),
          stock_quantity: Number(item.stock_quantity),
        }),
      );

      setProducts(formattedData);
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    listproducts();
  }, []);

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
      <Table<DataType>
        columns={columns}
        dataSource={products}
        loading={loading}
        rowKey="key"
      />
    </>
  );
};

export default ViewProduct;
