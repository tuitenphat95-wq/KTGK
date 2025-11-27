// import React from "react";
// import { Product } from "../types";
// import { useCart } from "../context/CartContext";

// interface ProductCardProps {
//   product: Product;
// }

// const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
//   const { dispatch } = useCart();

//   const handleAddToCart = () => {
//     dispatch({ type: "ADD_ITEM", payload: product });
//   };

//   const formatPrice = (price: number) => {
//     return new Intl.NumberFormat("vi-VN", {
//       style: "currency",
//       currency: "VND",
//     }).format(price);
//   };

//   return (
//     <div style={cardStyle}>
//       <div style={imageStyle}>
//         <img src={product.image} alt={product.name} style={imgStyle} />
//         {!product.inStock && <div style={outOfStockStyle}>Hết hàng</div>}
//       </div>

//       <div style={infoStyle}>
//         <h3 style={nameStyle}>{product.name}</h3>
//         <p style={brandStyle}>{product.brand}</p>
//         <p style={descriptionStyle}>
//           {product.description.substring(0, 100)}...
//         </p>
//         <div style={priceStyle}>{formatPrice(product.price)}</div>

//         <button
//           style={{
//             ...addToCartBtnStyle,
//             ...(!product.inStock ? disabledBtnStyle : {}),
//           }}
//           onClick={handleAddToCart}
//           disabled={!product.inStock}
//         >
//           {product.inStock ? "Thêm vào giỏ" : "Hết hàng"}
//         </button>
//       </div>
//     </div>
//   );
// };

// // Styles
// const cardStyle: React.CSSProperties = {
//   background: "white",
//   borderRadius: "10px",
//   boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
//   overflow: "hidden",
//   transition: "transform 0.3s, box-shadow 0.3s",
//   cursor: "pointer",
// };

// const imageStyle: React.CSSProperties = {
//   position: "relative",
//   height: "200px",
//   overflow: "hidden",
// };

// const imgStyle: React.CSSProperties = {
//   width: "100%",
//   height: "100%",
//   objectFit: "cover",
// };

// const outOfStockStyle: React.CSSProperties = {
//   position: "absolute",
//   top: "10px",
//   right: "10px",
//   background: "rgba(255,0,0,0.8)",
//   color: "white",
//   padding: "5px 10px",
//   borderRadius: "5px",
//   fontSize: "0.8rem",
// };

// const infoStyle: React.CSSProperties = {
//   padding: "1.5rem",
// };

// const nameStyle: React.CSSProperties = {
//   fontSize: "1.2rem",
//   fontWeight: "bold",
//   margin: "0 0 0.5rem 0",
//   color: "#333",
// };

// const brandStyle: React.CSSProperties = {
//   color: "#666",
//   fontSize: "0.9rem",
//   margin: "0 0 0.5rem 0",
// };

// const descriptionStyle: React.CSSProperties = {
//   color: "#777",
//   fontSize: "0.9rem",
//   margin: "0 0 1rem 0",
//   lineHeight: "1.4",
// };

// const priceStyle: React.CSSProperties = {
//   fontSize: "1.3rem",
//   fontWeight: "bold",
//   color: "#e44d26",
//   margin: "0 0 1rem 0",
// };

// const addToCartBtnStyle: React.CSSProperties = {
//   background: "linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)",
//   color: "white",
//   border: "none",
//   padding: "0.75rem 1.5rem",
//   borderRadius: "5px",
//   fontSize: "1rem",
//   fontWeight: "bold",
//   cursor: "pointer",
//   transition: "all 0.3s",
//   width: "100%",
// };

// const disabledBtnStyle: React.CSSProperties = {
//   background: "#ccc",
//   cursor: "not-allowed",
// };

// export default ProductCard; // ← QUAN TRỌNG: Phải có dòng này
import React from "react";
import { Product } from "../types";
import { useCart } from "../context/CartContext";

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { dispatch } = useCart();

  const handleAddToCart = () => {
    console.log("=== DEBUG PRODUCT ===");
    console.log("Full product data:", product);
    console.log("Product ID:", product.id);
    console.log("Product name:", product.name);
    console.log("Product price:", product.price);
    console.log("Product inStock:", product.inStock);

    // Tạm thời gán ID nếu thiếu
    const productToAdd = {
      ...product,
      id: product.id || `temp-${Date.now()}-${Math.random()}`,
      inStock: product.inStock !== undefined ? product.inStock : true,
    };

    dispatch({ type: "ADD_ITEM", payload: productToAdd });
    alert(`✅ Đã thêm ${product.name} vào giỏ hàng!`);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(price);
  };

  return (
    <div style={cardStyle}>
      <div style={imageStyle}>
        <img src={product.image} alt={product.name} style={imgStyle} />
        {!product.inStock && <div style={outOfStockStyle}>Hết hàng</div>}
      </div>

      <div style={infoStyle}>
        <h3 style={nameStyle}>{product.name}</h3>
        <p style={brandStyle}>{product.brand}</p>
        <p style={descriptionStyle}>
          {product.description?.substring(0, 100)}...
        </p>
        <div style={priceStyle}>{formatPrice(product.price)}</div>

        <button style={addToCartBtnStyle} onClick={handleAddToCart}>
          Thêm vào giỏ
        </button>
      </div>
    </div>
  );
};

// Styles (giữ nguyên)
const cardStyle: React.CSSProperties = {
  background: "white",
  borderRadius: "10px",
  boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
  overflow: "hidden",
  transition: "transform 0.3s, box-shadow 0.3s",
  cursor: "pointer",
};

const imageStyle: React.CSSProperties = {
  position: "relative",
  height: "200px",
  overflow: "hidden",
};

const imgStyle: React.CSSProperties = {
  width: "100%",
  height: "100%",
  objectFit: "cover",
};

const outOfStockStyle: React.CSSProperties = {
  position: "absolute",
  top: "10px",
  right: "10px",
  background: "rgba(255,0,0,0.8)",
  color: "white",
  padding: "5px 10px",
  borderRadius: "5px",
  fontSize: "0.8rem",
};

const infoStyle: React.CSSProperties = {
  padding: "1.5rem",
};

const nameStyle: React.CSSProperties = {
  fontSize: "1.2rem",
  fontWeight: "bold",
  margin: "0 0 0.5rem 0",
  color: "#333",
};

const brandStyle: React.CSSProperties = {
  color: "#666",
  fontSize: "0.9rem",
  margin: "0 0 0.5rem 0",
};

const descriptionStyle: React.CSSProperties = {
  color: "#777",
  fontSize: "0.9rem",
  margin: "0 0 1rem 0",
  lineHeight: "1.4",
};

const priceStyle: React.CSSProperties = {
  fontSize: "1.3rem",
  fontWeight: "bold",
  color: "#e44d26",
  margin: "0 0 1rem 0",
};

const addToCartBtnStyle: React.CSSProperties = {
  background: "linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)",
  color: "white",
  border: "none",
  padding: "0.75rem 1.5rem",
  borderRadius: "5px",
  fontSize: "1rem",
  fontWeight: "bold",
  cursor: "pointer",
  transition: "all 0.3s",
  width: "100%",
};

export default ProductCard;
