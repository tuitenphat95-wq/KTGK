// import React, { useEffect, useState } from "react";
// import { collection, getDocs } from "firebase/firestore";
// import { db } from "../firebase/config";
// import { Product } from "../types";
// import ProductCard from "../components/ProductCard";

// const Products: React.FC = () => {
//   const [products, setProducts] = useState<Product[]>([]);
//   const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [selectedBrand, setSelectedBrand] = useState("");
//   const [selectedCategory, setSelectedCategory] = useState("");

//   useEffect(() => {
//     const fetchProducts = async () => {
//       try {
//         const querySnapshot = await getDocs(collection(db, "products"));
//         const productsData: Product[] = [];
//         querySnapshot.forEach((doc) => {
//           productsData.push({ id: doc.id, ...doc.data() } as Product);
//         });
//         setProducts(productsData);
//         setFilteredProducts(productsData);
//       } catch (error) {
//         console.error("Error fetching products:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchProducts();
//   }, []);

//   useEffect(() => {
//     let filtered = products;

//     if (searchTerm) {
//       filtered = filtered.filter(
//         (product) =>
//           product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//           product.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
//           product.description.toLowerCase().includes(searchTerm.toLowerCase())
//       );
//     }

//     if (selectedBrand) {
//       filtered = filtered.filter((product) => product.brand === selectedBrand);
//     }

//     if (selectedCategory) {
//       filtered = filtered.filter(
//         (product) => product.category === selectedCategory
//       );
//     }

//     setFilteredProducts(filtered);
//   }, [searchTerm, selectedBrand, selectedCategory, products]);

//   const brands = Array.from(new Set(products.map((p) => p.brand)));
//   const categories = Array.from(new Set(products.map((p) => p.category)));

//   return (
//     <div style={productsPageStyle}>
//       <div style={containerStyle}>
//         <h1 style={pageTitleStyle}>Tất cả sản phẩm</h1>

//         {/* Filters */}
//         <div style={filtersStyle}>
//           <div style={searchBoxStyle}>
//             <input
//               type="text"
//               placeholder="Tìm kiếm sản phẩm..."
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//               style={searchInputStyle}
//             />
//           </div>

//           <div style={filterGroupStyle}>
//             <select
//               value={selectedBrand}
//               onChange={(e) => setSelectedBrand(e.target.value)}
//               style={selectStyle}
//             >
//               <option value="">Tất cả thương hiệu</option>
//               {brands.map((brand) => (
//                 <option key={brand} value={brand}>
//                   {brand}
//                 </option>
//               ))}
//             </select>
//           </div>

//           <div style={filterGroupStyle}>
//             <select
//               value={selectedCategory}
//               onChange={(e) => setSelectedCategory(e.target.value)}
//               style={selectStyle}
//             >
//               <option value="">Tất cả danh mục</option>
//               {categories.map((category) => (
//                 <option key={category} value={category}>
//                   {category}
//                 </option>
//               ))}
//             </select>
//           </div>

//           <button
//             onClick={() => {
//               setSearchTerm("");
//               setSelectedBrand("");
//               setSelectedCategory("");
//             }}
//             style={clearFiltersBtnStyle}
//           >
//             Xóa bộ lọc
//           </button>
//         </div>

//         {/* Results Count */}
//         <div style={resultsCountStyle}>
//           Tìm thấy {filteredProducts.length} sản phẩm
//         </div>

//         {/* Products Grid */}
//         {loading ? (
//           <div style={loadingStyle}>Đang tải sản phẩm...</div>
//         ) : filteredProducts.length === 0 ? (
//           <div style={noProductsStyle}>
//             <h3>Không tìm thấy sản phẩm phù hợp.</h3>
//             <p>Vui lòng thử lại với từ khóa hoặc bộ lọc khác.</p>
//           </div>
//         ) : (
//           <div style={productsGridStyle}>
//             {filteredProducts.map((product) => (
//               <ProductCard key={product.id} product={product} />
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// // Styles
// const productsPageStyle: React.CSSProperties = {
//   minHeight: "100vh",
//   background: "#f8f9fa",
//   padding: "2rem 0",
// };

// const containerStyle: React.CSSProperties = {
//   maxWidth: "1200px",
//   margin: "0 auto",
//   padding: "0 1rem",
// };

// const pageTitleStyle: React.CSSProperties = {
//   textAlign: "center",
//   fontSize: "2.5rem",
//   margin: "0 0 2rem 0",
//   color: "#333",
// };

// const filtersStyle: React.CSSProperties = {
//   display: "flex",
//   gap: "1rem",
//   alignItems: "center",
//   flexWrap: "wrap",
//   background: "white",
//   padding: "1.5rem",
//   borderRadius: "10px",
//   boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
//   marginBottom: "2rem",
// };

// const searchBoxStyle: React.CSSProperties = {
//   flex: 1,
//   minWidth: "200px",
// };

// const searchInputStyle: React.CSSProperties = {
//   width: "100%",
//   padding: "0.75rem",
//   border: "1px solid #ddd",
//   borderRadius: "5px",
//   fontSize: "1rem",
// };

// const filterGroupStyle: React.CSSProperties = {
//   minWidth: "150px",
// };

// const selectStyle: React.CSSProperties = {
//   width: "100%",
//   padding: "0.75rem",
//   border: "1px solid #ddd",
//   borderRadius: "5px",
//   fontSize: "1rem",
//   background: "white",
// };

// const clearFiltersBtnStyle: React.CSSProperties = {
//   background: "#6c757d",
//   color: "white",
//   border: "none",
//   padding: "0.75rem 1rem",
//   borderRadius: "5px",
//   cursor: "pointer",
//   fontSize: "0.9rem",
// };

// const resultsCountStyle: React.CSSProperties = {
//   marginBottom: "1rem",
//   color: "#666",
//   fontSize: "0.9rem",
// };

// const productsGridStyle: React.CSSProperties = {
//   display: "grid",
//   gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
//   gap: "2rem",
// };

// const loadingStyle: React.CSSProperties = {
//   textAlign: "center",
//   fontSize: "1.2rem",
//   color: "#666",
//   padding: "3rem",
// };

// const noProductsStyle: React.CSSProperties = {
//   textAlign: "center",
//   padding: "3rem",
//   background: "white",
//   borderRadius: "10px",
//   boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
// };

// export default Products;

import React from "react";
import { useAuth } from "../context/AuthContext";

const Profile: React.FC = () => {
  const { currentUser } = useAuth();

  if (!currentUser) {
    return <div>Vui lòng đăng nhập để xem hồ sơ</div>;
  }

  return (
    <div style={profileStyle}>
      <div style={containerStyle}>
        <h1 style={titleStyle}>Hồ Sơ Cá Nhân</h1>

        <div style={profileCardStyle}>
          <div style={avatarStyle}>
            {currentUser.displayName?.charAt(0) ||
              currentUser.email?.charAt(0) ||
              "U"}
          </div>

          <div style={infoStyle}>
            <h2 style={nameStyle}>
              {currentUser.displayName || "Chưa cập nhật"}
            </h2>
            <p style={emailStyle}>{currentUser.email}</p>
            <p style={roleStyle}>
              Vai trò:{" "}
              {currentUser.role === "admin" ? "Quản trị viên" : "Người dùng"}
            </p>
          </div>
        </div>

        <div style={statsStyle}>
          <div style={statItemStyle}>
            <div style={statNumberStyle}>0</div>
            <div style={statLabelStyle}>Đơn hàng</div>
          </div>
          <div style={statItemStyle}>
            <div style={statNumberStyle}>0</div>
            <div style={statLabelStyle}>Sản phẩm đã mua</div>
          </div>
          <div style={statItemStyle}>
            <div style={statNumberStyle}>0</div>
            <div style={statLabelStyle}>Đánh giá</div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Styles
const profileStyle: React.CSSProperties = {
  minHeight: "100vh",
  background: "#f8f9fa",
  padding: "2rem 0",
};

const containerStyle: React.CSSProperties = {
  maxWidth: "600px",
  margin: "0 auto",
  padding: "0 1rem",
};

const titleStyle: React.CSSProperties = {
  textAlign: "center",
  fontSize: "2.5rem",
  margin: "0 0 2rem 0",
  color: "#333",
};

const profileCardStyle: React.CSSProperties = {
  background: "white",
  padding: "2rem",
  borderRadius: "15px",
  boxShadow: "0 5px 20px rgba(0,0,0,0.1)",
  display: "flex",
  alignItems: "center",
  gap: "2rem",
  marginBottom: "2rem",
};

const avatarStyle: React.CSSProperties = {
  width: "80px",
  height: "80px",
  borderRadius: "50%",
  background: "linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "white",
  fontSize: "2rem",
  fontWeight: "bold",
};

const infoStyle: React.CSSProperties = {
  flex: 1,
};

const nameStyle: React.CSSProperties = {
  fontSize: "1.5rem",
  margin: "0 0 0.5rem 0",
  color: "#333",
};

const emailStyle: React.CSSProperties = {
  fontSize: "1rem",
  color: "#666",
  margin: "0 0 0.5rem 0",
};

const roleStyle: React.CSSProperties = {
  fontSize: "0.9rem",
  color: "#1e3c72",
  fontWeight: "bold",
  margin: 0,
};

const statsStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)",
  gap: "1rem",
};

const statItemStyle: React.CSSProperties = {
  background: "white",
  padding: "1.5rem",
  borderRadius: "10px",
  boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
  textAlign: "center",
};

const statNumberStyle: React.CSSProperties = {
  fontSize: "2rem",
  fontWeight: "bold",
  color: "#1e3c72",
  marginBottom: "0.5rem",
};

const statLabelStyle: React.CSSProperties = {
  fontSize: "0.9rem",
  color: "#666",
};

export default Profile;
