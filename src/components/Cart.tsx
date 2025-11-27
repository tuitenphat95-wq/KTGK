import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import Checkout from "./Checkout";

const Cart: React.FC = () => {
  const { state, dispatch } = useCart();
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [showCheckout, setShowCheckout] = useState(false);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(price);
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity < 1) return;
    dispatch({ type: "UPDATE_QUANTITY", payload: { id, quantity } });
  };

  const removeItem = (id: string) => {
    dispatch({ type: "REMOVE_ITEM", payload: id });
  };

  const handleCheckout = () => {
    if (!currentUser) {
      navigate("/login");
      return;
    }
    setShowCheckout(true);
  };

  if (showCheckout) {
    return <Checkout onCancel={() => setShowCheckout(false)} />;
  }

  if (state.items.length === 0) {
    return (
      <div style={emptyCartStyle}>
        <h2>Giỏ hàng trống</h2>
        <p>Hãy thêm sản phẩm vào giỏ hàng!</p>
        <button
          onClick={() => navigate("/products")}
          style={continueShoppingBtnStyle}
        >
          Tiếp tục mua sắm
        </button>
      </div>
    );
  }

  return (
    <div style={cartStyle}>
      <h2 style={titleStyle}>Giỏ hàng của bạn</h2>

      <div style={cartItemsStyle}>
        {state.items.map((item) => (
          <div key={item.product.id} style={cartItemStyle}>
            <img
              src={item.product.image}
              alt={item.product.name}
              style={itemImageStyle}
            />

            <div style={itemDetailsStyle}>
              <h4 style={itemNameStyle}>{item.product.name}</h4>
              <p style={itemBrandStyle}>{item.product.brand}</p>
              <p style={itemPriceStyle}>{formatPrice(item.product.price)}</p>
            </div>

            <div style={quantityControlsStyle}>
              <button
                onClick={() =>
                  updateQuantity(item.product.id, item.quantity - 1)
                }
                style={quantityBtnStyle}
              >
                -
              </button>
              <span style={quantityStyle}>{item.quantity}</span>
              <button
                onClick={() =>
                  updateQuantity(item.product.id, item.quantity + 1)
                }
                style={quantityBtnStyle}
              >
                +
              </button>
            </div>

            <div style={itemTotalStyle}>
              {formatPrice(item.product.price * item.quantity)}
            </div>

            <button
              onClick={() => removeItem(item.product.id)}
              style={removeBtnStyle}
            >
              🗑️
            </button>
          </div>
        ))}
      </div>

      <div style={cartSummaryStyle}>
        <div style={totalStyle}>
          <strong>Tổng cộng: {formatPrice(state.total)}</strong>
        </div>

        <div style={cartActionsStyle}>
          <button
            onClick={() => navigate("/products")}
            style={continueShoppingBtnStyle}
          >
            Tiếp tục mua sắm
          </button>
          <button onClick={handleCheckout} style={checkoutBtnStyle}>
            Thanh toán
          </button>
        </div>
      </div>
    </div>
  );
};

// Styles
const cartStyle: React.CSSProperties = {
  maxWidth: "1000px",
  margin: "2rem auto",
  padding: "0 1rem",
};

const titleStyle: React.CSSProperties = {
  textAlign: "center",
  color: "#333",
  marginBottom: "2rem",
};

const cartItemsStyle: React.CSSProperties = {
  marginBottom: "2rem",
};

const cartItemStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  padding: "1rem",
  border: "1px solid #eee",
  borderRadius: "10px",
  marginBottom: "1rem",
  background: "white",
  boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
};

const itemImageStyle: React.CSSProperties = {
  width: "80px",
  height: "80px",
  objectFit: "cover",
  borderRadius: "5px",
  marginRight: "1rem",
};

const itemDetailsStyle: React.CSSProperties = {
  flex: 1,
};

const itemNameStyle: React.CSSProperties = {
  margin: "0 0 0.5rem 0",
  color: "#333",
};

const itemBrandStyle: React.CSSProperties = {
  margin: "0 0 0.5rem 0",
  color: "#666",
  fontSize: "0.9rem",
};

const itemPriceStyle: React.CSSProperties = {
  margin: 0,
  color: "#e44d26",
  fontWeight: "bold",
};

const quantityControlsStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "0.5rem",
  margin: "0 1rem",
};

const quantityBtnStyle: React.CSSProperties = {
  background: "#f0f0f0",
  border: "none",
  width: "30px",
  height: "30px",
  borderRadius: "5px",
  cursor: "pointer",
  fontSize: "1rem",
};

const quantityStyle: React.CSSProperties = {
  padding: "0 1rem",
  fontWeight: "bold",
};

const itemTotalStyle: React.CSSProperties = {
  fontWeight: "bold",
  fontSize: "1.1rem",
  color: "#e44d26",
  margin: "0 1rem",
};

const removeBtnStyle: React.CSSProperties = {
  background: "none",
  border: "none",
  fontSize: "1.2rem",
  cursor: "pointer",
  padding: "0.5rem",
};

const cartSummaryStyle: React.CSSProperties = {
  background: "white",
  padding: "2rem",
  borderRadius: "10px",
  boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
  textAlign: "center",
};

const totalStyle: React.CSSProperties = {
  fontSize: "1.5rem",
  marginBottom: "1.5rem",
  color: "#333",
};

const cartActionsStyle: React.CSSProperties = {
  display: "flex",
  gap: "1rem",
  justifyContent: "center",
};

const continueShoppingBtnStyle: React.CSSProperties = {
  background: "#6c757d",
  color: "white",
  border: "none",
  padding: "0.75rem 1.5rem",
  borderRadius: "5px",
  cursor: "pointer",
  fontSize: "1rem",
  textDecoration: "none",
};

const checkoutBtnStyle: React.CSSProperties = {
  background: "linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)",
  color: "white",
  border: "none",
  padding: "0.75rem 1.5rem",
  borderRadius: "5px",
  cursor: "pointer",
  fontSize: "1rem",
  fontWeight: "bold",
};

const emptyCartStyle: React.CSSProperties = {
  textAlign: "center",
  padding: "4rem 2rem",
};

export default Cart;
