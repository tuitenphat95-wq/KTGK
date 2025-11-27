import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase/config";
import { useNavigate } from "react-router-dom";

interface CheckoutProps {
  onCancel: () => void;
}

const Checkout: React.FC<CheckoutProps> = ({ onCancel }) => {
  const { state, dispatch } = useCart();
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const [paymentMethod, setPaymentMethod] = useState<
    "cash" | "card" | "transfer"
  >("cash");
  const [shippingAddress, setShippingAddress] = useState("");
  const [customerName, setCustomerName] = useState(
    currentUser?.displayName || ""
  );
  const [customerPhone, setCustomerPhone] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(price);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser || !shippingAddress || !customerName || !customerPhone)
      return;

    setIsProcessing(true);

    try {
      const orderData = {
        userId: currentUser.uid,
        items: state.items,
        total: state.total,
        status: "pending",
        paymentMethod,
        shippingAddress,
        customerName,
        customerPhone,
        createdAt: new Date(),
      };

      await addDoc(collection(db, "orders"), orderData);

      // Clear cart
      dispatch({ type: "CLEAR_CART" });

      // Redirect to success page
      navigate("/order-success");
    } catch (error) {
      console.error("Order error:", error);
      alert("Có lỗi xảy ra khi đặt hàng. Vui lòng thử lại.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div style={checkoutStyle}>
      <h2 style={titleStyle}>Thanh toán</h2>

      <div style={checkoutContentStyle}>
        <form onSubmit={handleSubmit} style={checkoutFormStyle}>
          <div style={formSectionStyle}>
            <h3 style={sectionTitleStyle}>Thông tin khách hàng</h3>
            <input
              type="text"
              placeholder="Họ và tên"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              required
              style={inputStyle}
            />
            <input
              type="tel"
              placeholder="Số điện thoại"
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
              required
              style={inputStyle}
            />
            <textarea
              value={shippingAddress}
              onChange={(e) => setShippingAddress(e.target.value)}
              placeholder="Địa chỉ giao hàng"
              required
              rows={4}
              style={textareaStyle}
            />
          </div>

          <div style={formSectionStyle}>
            <h3 style={sectionTitleStyle}>Phương thức thanh toán</h3>
            <div style={paymentMethodsStyle}>
              <label style={paymentLabelStyle}>
                <input
                  type="radio"
                  value="cash"
                  checked={paymentMethod === "cash"}
                  onChange={(e) => setPaymentMethod(e.target.value as "cash")}
                  style={radioStyle}
                />
                💵 Thanh toán tiền mặt khi nhận hàng
              </label>

              <label style={paymentLabelStyle}>
                <input
                  type="radio"
                  value="transfer"
                  checked={paymentMethod === "transfer"}
                  onChange={(e) =>
                    setPaymentMethod(e.target.value as "transfer")
                  }
                  style={radioStyle}
                />
                🏦 Chuyển khoản ngân hàng
              </label>

              <label style={paymentLabelStyle}>
                <input
                  type="radio"
                  value="card"
                  checked={paymentMethod === "card"}
                  onChange={(e) => setPaymentMethod(e.target.value as "card")}
                  style={radioStyle}
                />
                💳 Thẻ tín dụng/Ghi nợ
              </label>
            </div>
          </div>

          <div style={orderSummaryStyle}>
            <h3 style={sectionTitleStyle}>Tóm tắt đơn hàng</h3>
            {state.items.map((item) => (
              <div key={item.product.id} style={orderItemStyle}>
                <span>
                  {item.product.name} x {item.quantity}
                </span>
                <span>{formatPrice(item.product.price * item.quantity)}</span>
              </div>
            ))}
            <div style={orderTotalStyle}>
              <strong>Tổng cộng: {formatPrice(state.total)}</strong>
            </div>
          </div>

          <div style={checkoutActionsStyle}>
            <button type="button" onClick={onCancel} style={cancelBtnStyle}>
              Quay lại giỏ hàng
            </button>
            <button
              type="submit"
              disabled={isProcessing}
              style={submitOrderBtnStyle}
            >
              {isProcessing ? "Đang xử lý..." : "Đặt hàng"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// Styles
const checkoutStyle: React.CSSProperties = {
  maxWidth: "800px",
  margin: "2rem auto",
  padding: "0 1rem",
};

const titleStyle: React.CSSProperties = {
  textAlign: "center",
  color: "#333",
  marginBottom: "2rem",
};

const checkoutContentStyle: React.CSSProperties = {
  background: "white",
  borderRadius: "10px",
  boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
  padding: "2rem",
};

const checkoutFormStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "2rem",
};

const formSectionStyle: React.CSSProperties = {
  padding: "1.5rem",
  border: "1px solid #eee",
  borderRadius: "8px",
};

const sectionTitleStyle: React.CSSProperties = {
  margin: "0 0 1rem 0",
  color: "#333",
  fontSize: "1.2rem",
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "0.75rem",
  border: "1px solid #ddd",
  borderRadius: "5px",
  fontSize: "1rem",
  marginBottom: "1rem",
  boxSizing: "border-box",
};

const textareaStyle: React.CSSProperties = {
  width: "100%",
  padding: "0.75rem",
  border: "1px solid #ddd",
  borderRadius: "5px",
  fontSize: "1rem",
  marginBottom: "1rem",
  boxSizing: "border-box",
  fontFamily: "inherit",
};

const paymentMethodsStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "1rem",
};

const paymentLabelStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "0.5rem",
  cursor: "pointer",
  padding: "0.5rem",
  borderRadius: "5px",
  transition: "background 0.3s",
};

const radioStyle: React.CSSProperties = {
  margin: 0,
};

const orderSummaryStyle: React.CSSProperties = {
  padding: "1.5rem",
  background: "#f8f9fa",
  borderRadius: "8px",
};

const orderItemStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  padding: "0.5rem 0",
  borderBottom: "1px solid #eee",
};

const orderTotalStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  padding: "1rem 0 0 0",
  borderTop: "2px solid #ddd",
  marginTop: "1rem",
  fontSize: "1.2rem",
};

const checkoutActionsStyle: React.CSSProperties = {
  display: "flex",
  gap: "1rem",
  justifyContent: "center",
};

const cancelBtnStyle: React.CSSProperties = {
  background: "#6c757d",
  color: "white",
  border: "none",
  padding: "0.75rem 1.5rem",
  borderRadius: "5px",
  cursor: "pointer",
  fontSize: "1rem",
};

const submitOrderBtnStyle: React.CSSProperties = {
  background: "linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)",
  color: "white",
  border: "none",
  padding: "0.75rem 2rem",
  borderRadius: "5px",
  cursor: "pointer",
  fontSize: "1.1rem",
  fontWeight: "bold",
};

export default Checkout;
