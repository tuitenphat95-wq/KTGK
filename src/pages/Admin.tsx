import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  doc,
  deleteDoc,
} from "firebase/firestore";
import { db } from "../firebase/config";
import { Product, Order, User } from "../types";

const Admin: React.FC = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"products" | "orders" | "users">(
    "products"
  );
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  // Product form state
  const [productForm, setProductForm] = useState({
    name: "",
    price: 0,
    image: "",
    description: "",
    category: "",
    brand: "",
    inStock: true,
  });

  useEffect(() => {
    if (currentUser?.role !== "admin") {
      navigate("/");
      return;
    }
    fetchData();
  }, [currentUser, navigate]);

  const fetchData = async () => {
    try {
      setLoading(true);
      await Promise.all([fetchProducts(), fetchOrders(), fetchUsers()]);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchProducts = async () => {
    const querySnapshot = await getDocs(collection(db, "products"));
    const productsData: Product[] = [];
    querySnapshot.forEach((doc) => {
      productsData.push({ id: doc.id, ...doc.data() } as Product);
    });
    setProducts(productsData);
  };

  const fetchOrders = async () => {
    const querySnapshot = await getDocs(collection(db, "orders"));
    const ordersData: Order[] = [];
    querySnapshot.forEach((doc) => {
      ordersData.push({ id: doc.id, ...doc.data() } as Order);
    });
    setOrders(
      ordersData.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      )
    );
  };

  const fetchUsers = async () => {
    const querySnapshot = await getDocs(collection(db, "users"));
    const usersData: User[] = [];
    querySnapshot.forEach((doc) => {
      usersData.push({ uid: doc.id, ...doc.data() } as User);
    });
    setUsers(usersData);
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, "products"), {
        ...productForm,
        price: Number(productForm.price),
        createdAt: new Date(),
      });
      setProductForm({
        name: "",
        price: 0,
        image: "",
        description: "",
        category: "",
        brand: "",
        inStock: true,
      });
      fetchProducts();
      alert("Thêm sản phẩm thành công!");
    } catch (error) {
      console.error("Error adding product:", error);
      alert("Có lỗi xảy ra khi thêm sản phẩm");
    }
  };

  const handleUpdateOrderStatus = async (
    orderId: string,
    status: Order["status"]
  ) => {
    try {
      await updateDoc(doc(db, "orders", orderId), { status });
      fetchOrders();
      alert("Cập nhật trạng thái đơn hàng thành công!");
    } catch (error) {
      console.error("Error updating order:", error);
      alert("Có lỗi xảy ra khi cập nhật đơn hàng");
    }
  };

  const handleDeleteProduct = async (productId: string) => {
    if (window.confirm("Bạn có chắc muốn xóa sản phẩm này?")) {
      try {
        await deleteDoc(doc(db, "products", productId));
        fetchProducts();
        alert("Xóa sản phẩm thành công!");
      } catch (error) {
        console.error("Error deleting product:", error);
        alert("Có lỗi xảy ra khi xóa sản phẩm");
      }
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(price);
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString("vi-VN");
  };

  if (currentUser?.role !== "admin") {
    return null;
  }

  return (
    <div style={adminStyle}>
      <div style={containerStyle}>
        <h1 style={titleStyle}>Trang Quản Trị</h1>

        {/* Tabs */}
        <div style={tabsStyle}>
          <button
            style={{
              ...tabStyle,
              ...(activeTab === "products" ? activeTabStyle : {}),
            }}
            onClick={() => setActiveTab("products")}
          >
            Sản Phẩm ({products.length})
          </button>
          <button
            style={{
              ...tabStyle,
              ...(activeTab === "orders" ? activeTabStyle : {}),
            }}
            onClick={() => setActiveTab("orders")}
          >
            Đơn Hàng ({orders.length})
          </button>
          <button
            style={{
              ...tabStyle,
              ...(activeTab === "users" ? activeTabStyle : {}),
            }}
            onClick={() => setActiveTab("users")}
          >
            Người Dùng ({users.length})
          </button>
        </div>

        {loading ? (
          <div style={loadingStyle}>Đang tải dữ liệu...</div>
        ) : (
          <>
            {/* Products Tab */}
            {activeTab === "products" && (
              <div style={tabContentStyle}>
                <h2>Quản lý sản phẩm</h2>

                {/* Add Product Form */}
                <form onSubmit={handleAddProduct} style={formStyle}>
                  <h3>Thêm sản phẩm mới</h3>
                  <div style={formGridStyle}>
                    <input
                      type="text"
                      placeholder="Tên sản phẩm"
                      value={productForm.name}
                      onChange={(e) =>
                        setProductForm({ ...productForm, name: e.target.value })
                      }
                      required
                      style={inputStyle}
                    />
                    <input
                      type="number"
                      placeholder="Giá"
                      value={productForm.price}
                      onChange={(e) =>
                        setProductForm({
                          ...productForm,
                          price: Number(e.target.value),
                        })
                      }
                      required
                      style={inputStyle}
                    />
                    <input
                      type="text"
                      placeholder="Hình ảnh URL"
                      value={productForm.image}
                      onChange={(e) =>
                        setProductForm({
                          ...productForm,
                          image: e.target.value,
                        })
                      }
                      required
                      style={inputStyle}
                    />
                    <input
                      type="text"
                      placeholder="Thương hiệu"
                      value={productForm.brand}
                      onChange={(e) =>
                        setProductForm({
                          ...productForm,
                          brand: e.target.value,
                        })
                      }
                      required
                      style={inputStyle}
                    />
                    <input
                      type="text"
                      placeholder="Danh mục"
                      value={productForm.category}
                      onChange={(e) =>
                        setProductForm({
                          ...productForm,
                          category: e.target.value,
                        })
                      }
                      required
                      style={inputStyle}
                    />
                    <textarea
                      placeholder="Mô tả sản phẩm"
                      value={productForm.description}
                      onChange={(e) =>
                        setProductForm({
                          ...productForm,
                          description: e.target.value,
                        })
                      }
                      required
                      style={{
                        ...inputStyle,
                        gridColumn: "1 / -1",
                        minHeight: "100px",
                      }}
                    />
                  </div>
                  <button type="submit" style={submitBtnStyle}>
                    Thêm sản phẩm
                  </button>
                </form>

                {/* Products List */}
                <div style={productsListStyle}>
                  <h3>Danh sách sản phẩm</h3>
                  <div style={tableContainerStyle}>
                    <table style={tableStyle}>
                      <thead>
                        <tr>
                          <th style={thStyle}>Hình ảnh</th>
                          <th style={thStyle}>Tên sản phẩm</th>
                          <th style={thStyle}>Giá</th>
                          <th style={thStyle}>Thương hiệu</th>
                          <th style={thStyle}>Tình trạng</th>
                          <th style={thStyle}>Thao tác</th>
                        </tr>
                      </thead>
                      <tbody>
                        {products.map((product) => (
                          <tr key={product.id} style={trStyle}>
                            <td style={tdStyle}>
                              <img
                                src={product.image}
                                alt={product.name}
                                style={productImageStyle}
                              />
                            </td>
                            <td style={tdStyle}>{product.name}</td>
                            <td style={tdStyle}>
                              {formatPrice(product.price)}
                            </td>
                            <td style={tdStyle}>{product.brand}</td>
                            <td style={tdStyle}>
                              <span
                                style={{
                                  ...statusBadgeStyle,
                                  ...(product.inStock
                                    ? inStockStyle
                                    : outOfStockStyle),
                                }}
                              >
                                {product.inStock ? "Còn hàng" : "Hết hàng"}
                              </span>
                            </td>
                            <td style={tdStyle}>
                              <button
                                onClick={() => handleDeleteProduct(product.id)}
                                style={deleteBtnStyle}
                              >
                                Xóa
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* Orders Tab */}
            {activeTab === "orders" && (
              <div style={tabContentStyle}>
                <h2>Quản lý đơn hàng</h2>
                <div style={tableContainerStyle}>
                  <table style={tableStyle}>
                    <thead>
                      <tr>
                        <th style={thStyle}>Mã đơn</th>
                        <th style={thStyle}>Khách hàng</th>
                        <th style={thStyle}>Sản phẩm</th>
                        <th style={thStyle}>Tổng tiền</th>
                        <th style={thStyle}>PTTT</th>
                        <th style={thStyle}>Trạng thái</th>
                        <th style={thStyle}>Ngày đặt</th>
                        <th style={thStyle}>Thao tác</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map((order) => (
                        <tr key={order.id} style={trStyle}>
                          <td style={tdStyle}>{order.id.slice(-8)}</td>
                          <td style={tdStyle}>{order.customerName}</td>
                          <td style={tdStyle}>
                            {order.items.map((item) => (
                              <div key={item.product.id} style={orderItemStyle}>
                                {item.product.name} x {item.quantity}
                              </div>
                            ))}
                          </td>
                          <td style={tdStyle}>{formatPrice(order.total)}</td>
                          <td style={tdStyle}>
                            {order.paymentMethod === "cash" && "Tiền mặt"}
                            {order.paymentMethod === "card" && "Thẻ"}
                            {order.paymentMethod === "transfer" &&
                              "Chuyển khoản"}
                          </td>
                          <td style={tdStyle}>
                            <span
                              style={{
                                ...statusBadgeStyle,
                                ...(order.status === "pending"
                                  ? pendingStyle
                                  : order.status === "confirmed"
                                  ? confirmedStyle
                                  : order.status === "shipped"
                                  ? shippedStyle
                                  : deliveredStyle),
                              }}
                            >
                              {order.status === "pending" && "Chờ xử lý"}
                              {order.status === "confirmed" && "Đã xác nhận"}
                              {order.status === "shipped" && "Đang giao"}
                              {order.status === "delivered" && "Đã giao"}
                            </span>
                          </td>
                          <td style={tdStyle}>{formatDate(order.createdAt)}</td>
                          <td style={tdStyle}>
                            <select
                              value={order.status}
                              onChange={(e) =>
                                handleUpdateOrderStatus(
                                  order.id,
                                  e.target.value as Order["status"]
                                )
                              }
                              style={statusSelectStyle}
                            >
                              <option value="pending">Chờ xử lý</option>
                              <option value="confirmed">Đã xác nhận</option>
                              <option value="shipped">Đang giao</option>
                              <option value="delivered">Đã giao</option>
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Users Tab */}
            {activeTab === "users" && (
              <div style={tabContentStyle}>
                <h2>Quản lý người dùng</h2>
                <div style={tableContainerStyle}>
                  <table style={tableStyle}>
                    <thead>
                      <tr>
                        <th style={thStyle}>UID</th>
                        <th style={thStyle}>Email</th>
                        <th style={thStyle}>Họ tên</th>
                        <th style={thStyle}>Vai trò</th>
                        <th style={thStyle}>Ngày tạo</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((user) => (
                        <tr key={user.uid} style={trStyle}>
                          <td style={tdStyle}>{user.uid.slice(-8)}</td>
                          <td style={tdStyle}>{user.email}</td>
                          <td style={tdStyle}>
                            {user.displayName || "Chưa cập nhật"}
                          </td>
                          <td style={tdStyle}>
                            <span
                              style={{
                                ...statusBadgeStyle,
                                ...(user.role === "admin"
                                  ? adminRoleStyle
                                  : userRoleStyle),
                              }}
                            >
                              {user.role === "admin"
                                ? "Quản trị"
                                : "Người dùng"}
                            </span>
                          </td>
                          <td style={tdStyle}>
                            {user.uid === currentUser.uid
                              ? "Hiện tại"
                              : formatDate(new Date())}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

// Styles
const adminStyle: React.CSSProperties = {
  minHeight: "100vh",
  background: "#f8f9fa",
  padding: "2rem 0",
};

const containerStyle: React.CSSProperties = {
  maxWidth: "1200px",
  margin: "0 auto",
  padding: "0 1rem",
};

const titleStyle: React.CSSProperties = {
  textAlign: "center",
  fontSize: "2.5rem",
  margin: "0 0 2rem 0",
  color: "#333",
};

const tabsStyle: React.CSSProperties = {
  display: "flex",
  gap: "0",
  background: "white",
  borderRadius: "10px",
  boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
  marginBottom: "2rem",
  overflow: "hidden",
};

const tabStyle: React.CSSProperties = {
  flex: 1,
  padding: "1rem 2rem",
  border: "none",
  background: "transparent",
  cursor: "pointer",
  fontSize: "1rem",
  fontWeight: "500",
  transition: "all 0.3s",
};

const activeTabStyle: React.CSSProperties = {
  background: "#1e3c72",
  color: "white",
};

const tabContentStyle: React.CSSProperties = {
  background: "white",
  padding: "2rem",
  borderRadius: "10px",
  boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
};

const loadingStyle: React.CSSProperties = {
  textAlign: "center",
  padding: "3rem",
  fontSize: "1.2rem",
  color: "#666",
};

const formStyle: React.CSSProperties = {
  marginBottom: "3rem",
  padding: "2rem",
  background: "#f8f9fa",
  borderRadius: "10px",
};

const formGridStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
  gap: "1rem",
  marginBottom: "1.5rem",
};

const inputStyle: React.CSSProperties = {
  padding: "0.75rem",
  border: "1px solid #ddd",
  borderRadius: "5px",
  fontSize: "1rem",
};

const submitBtnStyle: React.CSSProperties = {
  background: "#1e3c72",
  color: "white",
  border: "none",
  padding: "0.75rem 2rem",
  borderRadius: "5px",
  cursor: "pointer",
  fontSize: "1rem",
  fontWeight: "bold",
};

const productsListStyle: React.CSSProperties = {
  marginTop: "2rem",
};

const tableContainerStyle: React.CSSProperties = {
  overflowX: "auto",
};

const tableStyle: React.CSSProperties = {
  width: "100%",
  borderCollapse: "collapse",
  background: "white",
};

const thStyle: React.CSSProperties = {
  background: "#f8f9fa",
  padding: "1rem",
  textAlign: "left",
  borderBottom: "2px solid #dee2e6",
  fontWeight: "600",
  color: "#333",
};

const trStyle: React.CSSProperties = {
  borderBottom: "1px solid #dee2e6",
};

const tdStyle: React.CSSProperties = {
  padding: "1rem",
  verticalAlign: "top",
};

const productImageStyle: React.CSSProperties = {
  width: "50px",
  height: "50px",
  objectFit: "cover",
  borderRadius: "5px",
};

const statusBadgeStyle: React.CSSProperties = {
  padding: "0.25rem 0.75rem",
  borderRadius: "15px",
  fontSize: "0.8rem",
  fontWeight: "500",
};

const inStockStyle: React.CSSProperties = {
  background: "#d4edda",
  color: "#155724",
};

const outOfStockStyle: React.CSSProperties = {
  background: "#f8d7da",
  color: "#721c24",
};

const pendingStyle: React.CSSProperties = {
  background: "#fff3cd",
  color: "#856404",
};

const confirmedStyle: React.CSSProperties = {
  background: "#cce7ff",
  color: "#004085",
};

const shippedStyle: React.CSSProperties = {
  background: "#d1ecf1",
  color: "#0c5460",
};

const deliveredStyle: React.CSSProperties = {
  background: "#d4edda",
  color: "#155724",
};

const adminRoleStyle: React.CSSProperties = {
  background: "#f8d7da",
  color: "#721c24",
};

const userRoleStyle: React.CSSProperties = {
  background: "#d4edda",
  color: "#155724",
};

const deleteBtnStyle: React.CSSProperties = {
  background: "#dc3545",
  color: "white",
  border: "none",
  padding: "0.5rem 1rem",
  borderRadius: "5px",
  cursor: "pointer",
  fontSize: "0.8rem",
};

const statusSelectStyle: React.CSSProperties = {
  padding: "0.5rem",
  border: "1px solid #ddd",
  borderRadius: "5px",
  fontSize: "0.8rem",
};

const orderItemStyle: React.CSSProperties = {
  fontSize: "0.8rem",
  marginBottom: "0.25rem",
};

export default Admin;
