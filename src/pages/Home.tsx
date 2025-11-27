import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { collection, getDocs, limit, query } from "firebase/firestore";
import { db } from "../firebase/config";
import { Product } from "../types";
import ProductCard from "../components/ProductCard";

const Home: React.FC = () => {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const q = query(collection(db, "products"), limit(6));
        const querySnapshot = await getDocs(q);
        const products: Product[] = [];

        querySnapshot.forEach((doc) => {
          const data = doc.data();
          const product: Product = {
            id: doc.id,
            name: data.name || data.ten || "",
            price: data.gia || data.price || 0,
            image: data.hinhanh || data.image || "",
            description: data.mota || data.description || "",
            category: data.category || data.danhmuc || "",
            brand: data.brand || data.thuonghieu || "",
            inStock: data.inStock !== undefined ? data.inStock : true,
          };
          products.push(product);
        });

        setFeaturedProducts(products);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div style={homeStyle}>
      {/* HERO SECTION */}
      <section style={heroStyle}>
        <div style={heroOverlay}></div>
        <div style={heroContent}>
          <h1 style={heroTitle}>Badminton Pro Shop</h1>
          <p style={heroSubtitle}>
            Nơi cung cấp vợt cầu lông chính hãng – chất lượng cao – giá tốt nhất
          </p>
          <Link to="/products" style={ctaButton}>
            Mua sắm ngay
          </Link>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section style={sectionStyle}>
        <div style={container}>
          <h2 style={sectionTitle}>Sản phẩm nổi bật</h2>

          {loading ? (
            <div style={loadingWrapper}>
              <div style={spinner}></div>
              <p>Đang tải sản phẩm...</p>
            </div>
          ) : featuredProducts.length === 0 ? (
            <div style={noProductBox}>
              <h3>Chưa có sản phẩm nào</h3>
              <p>Vui lòng thêm sản phẩm trong trang Admin</p>
            </div>
          ) : (
            <div style={productsGrid}>
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          <div style={viewAllWrapper}>
            <Link to="/products" style={viewAllBtn}>
              Xem tất cả sản phẩm
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURES – đổi icon sang ảnh */}
      <section style={featuresSection}>
        <div style={container}>
          <div style={featuresGrid}>
            {features.map((f, i) => (
              <div style={featureCard} key={i}>
                <img src={f.image} alt={f.title} style={featureImage} />
                <h3 style={featureName}>{f.title}</h3>
                <p style={featureDesc}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BRANDS */}
      <section style={sectionStyle}>
        <div style={container}>
          <h2 style={sectionTitle}>Thương hiệu nổi bật</h2>

          <div style={brandsRow}>
            {brands.map((b, i) => (
              <div style={brandBox} key={i}>
                <div style={brandLogo}>{b.logo}</div>
                <span style={brandName}>{b.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={testimonialSection}>
        <div style={container}>
          <h2 style={{ ...sectionTitle, color: "white" }}>Khách hàng nói gì</h2>
          <div style={testimonialGrid}>
            {testimonials.map((t, i) => (
              <div style={testimonialCard} key={i}>
                <div style={testimonialText}>“{t.text}”</div>
                <div style={testimonialAuthor}>
                  <strong>{t.name}</strong>
                  <span>{t.city}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

/* ======================================
    DATA
========================================*/

const features = [
  {
    title: "Giao hàng nhanh",
    desc: "Miễn phí cho đơn từ 500k+",
    image: "https://cdn-icons-png.flaticon.com/512/1170/1170678.png",
  },
  {
    title: "Bảo hành chính hãng",
    desc: "Tất cả sản phẩm 12 tháng",
    image: "https://cdn-icons-png.flaticon.com/512/942/942748.png",
  },
  {
    title: "Chất lượng đảm bảo",
    desc: "100% sản phẩm chính hãng",
    image: "https://cdn-icons-png.flaticon.com/512/190/190411.png",
  },
  {
    title: "Hỗ trợ 24/7",
    desc: "Tư vấn nhiệt tình",
    image: "https://cdn-icons-png.flaticon.com/512/597/597177.png",
  },
];

const brands = [
  { logo: "Y", name: "YONEX" },
  { logo: "V", name: "VICTOR" },
  { logo: "L", name: "LI-NING" },
  { logo: "M", name: "MIZUNO" },
  { logo: "K", name: "KAWASAKI" },
];

const testimonials = [
  { text: "Sản phẩm chất lượng, đóng gói đẹp!", name: "Minh", city: "Hà Nội" },
  { text: "Giao hàng nhanh, tư vấn tốt.", name: "Hương", city: "TP.HCM" },
  { text: "Uy tín – chất lượng – giá tốt!", name: "Tuấn", city: "Đà Nẵng" },
];

/* ======================================
    STYLES
========================================*/

const homeStyle: React.CSSProperties = {
  background: "#f6f7fb",
};

/* HERO */
const heroStyle: React.CSSProperties = {
  position: "relative",
  backgroundImage:
    "url('https://images.pexels.com/photos/5739111/pexels-photo-5739111.jpeg')",
  backgroundSize: "cover",
  backgroundPosition: "center",
  height: "70vh",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "0 0 40px 40px",
};

const heroOverlay: React.CSSProperties = {
  position: "absolute",
  inset: 0,
  background: "rgba(0,0,0,0.55)",
};

const heroContent: React.CSSProperties = {
  position: "relative",
  color: "white",
  textAlign: "center",
  maxWidth: "800px",
};

const heroTitle: React.CSSProperties = {
  fontSize: "3.8rem",
  fontWeight: 800,
};

const heroSubtitle: React.CSSProperties = {
  fontSize: "1.2rem",
  opacity: 0.9,
  marginBottom: "2rem",
};

const ctaButton: React.CSSProperties = {
  background: "#ff6b35",
  padding: "1rem 2.5rem",
  color: "white",
  borderRadius: "50px",
  textDecoration: "none",
  fontWeight: "bold",
  transition: "0.3s",
};

/* SECTIONS */
const sectionStyle: React.CSSProperties = {
  padding: "5rem 2rem",
};

const container: React.CSSProperties = {
  maxWidth: "1200px",
  margin: "0 auto",
};

const sectionTitle: React.CSSProperties = {
  textAlign: "center",
  fontSize: "2.4rem",
  fontWeight: 800,
  marginBottom: "3rem",
};

/* PRODUCTS */
const productsGrid: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
  gap: "2rem",
};

const loadingWrapper: React.CSSProperties = {
  textAlign: "center",
};

const spinner: React.CSSProperties = {
  width: "40px",
  height: "40px",
  border: "4px solid #ddd",
  borderTop: "4px solid #1e3c72",
  borderRadius: "50%",
  animation: "spin 1s linear infinite",
};

const noProductBox: React.CSSProperties = {
  background: "white",
  padding: "3rem",
  borderRadius: "15px",
  textAlign: "center",
};

const viewAllWrapper = {
  textAlign: "center",
};

const viewAllBtn = {
  border: "2px solid #1e3c72",
  padding: "0.8rem 2rem",
  borderRadius: "8px",
  fontWeight: 700,
  color: "#1e3c72",
  textDecoration: "none",
};

/* FEATURES */
const featuresSection = {
  background: "#f1f4ff",
  padding: "5rem 2rem",
};

const featuresGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
  gap: "2rem",
};

const featureCard = {
  background: "white",
  padding: "2rem",
  borderRadius: "15px",
  textAlign: "center",
  boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
};

const featureImage: React.CSSProperties = {
  width: "60px",
  height: "60px",
  marginBottom: "1rem",
};

const featureName = {
  fontSize: "1.3rem",
  fontWeight: 700,
};

const featureDesc = {
  color: "#555",
};

/* BRANDS */
const brandsRow = {
  display: "flex",
  justifyContent: "center",
  gap: "2rem",
  flexWrap: "wrap",
};

const brandBox = {
  display: "flex",
  alignItems: "center",
  gap: "1rem",
  background: "#fff",
  padding: "1rem 1.5rem",
  borderRadius: "12px",
};

const brandLogo = {
  width: "45px",
  height: "45px",
  borderRadius: "50%",
  background: "linear-gradient(135deg,#1e3c72,#2a5298)",
  color: "white",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontWeight: 700,
};

const brandName = {
  fontWeight: 700,
};

/* TESTIMONIALS */
const testimonialSection = {
  background: "linear-gradient(135deg,#667eea,#764ba2)",
  padding: "5rem 2rem",
  color: "white",
};

const testimonialGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))",
  gap: "2rem",
};

const testimonialCard = {
  background: "rgba(255,255,255,0.15)",
  padding: "2rem",
  borderRadius: "15px",
  backdropFilter: "blur(10px)",
};

const testimonialText = {
  fontStyle: "italic",
  marginBottom: "1rem",
};

const testimonialAuthor = {
  opacity: 0.9,
};

export default Home;
