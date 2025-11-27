import React, { useState, useEffect } from "react";
import { initializeApp } from "firebase/app";
import { getFirestore, collection, getDocs } from "firebase/firestore";
import ProductCard from "../components/ProductCard"; // ← THÊM DÒNG NÀY

// CONFIG CỦA BẠN - chính xác
const firebaseConfig = {
  apiKey: "AIzaSyB2MsOsz4ipaWCv96aYgTlNbCIpIsW2O_I",
  authDomain: "ktgk-f3e95.firebaseapp.com",
  projectId: "ktgk-f3e95",
  storageBucket: "ktgk-f3e95.firebasestorage.app",
  messagingSenderId: "718061712932",
  appId: "1:718061712932:web:3dfbc999b8a59bc75a8ab1",
  measurementId: "G-M1BREH997V",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
  category: string;
  brand: string;
  inStock: boolean;
}

const Products: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  // LẤY DỮ LIỆU THẬT TỪ FIREBASE - XÓA MOCK DATA
  useEffect(() => {
    const fetchProductsFromFirebase = async () => {
      try {
        console.log("Đang kết nối đến Firebase của bạn...");

        // Lấy dữ liệu từ collection "Product" của BẠN
        const querySnapshot = await getDocs(collection(db, "Product"));
        const productsData: Product[] = [];

        querySnapshot.forEach((doc) => {
          const data = doc.data();
          console.log("Dữ liệu thật từ Firebase:", doc.id, data);

          // Map dữ liệu từ Firebase sang interface Product
          productsData.push({
            id: doc.id, // Product1, Product2, Product3,...
            name: data.name || "Chưa có tên",
            price: data.gia || data.gls || 0, // Dùng field từ Firebase của bạn
            image: data.hinhanh || "",
            description: data.mota || data.nota || "Chưa có mô tả",
            category: "sports", // Mặc định vì là đồ thể thao
            brand: "Yonex", // Mặc định vì sản phẩm của bạn là Yonex
            inStock: true,
          });
        });

        setProducts(productsData);
        setLoading(false);
      } catch (error) {
        console.error("Lỗi lấy dữ liệu từ Firebase:", error);
        setLoading(false);
      }
    };

    fetchProductsFromFirebase();
  }, []);

  return (
    <div style={{ padding: "20px", maxWidth: "1200px", margin: "0 auto" }}>
      <h1 style={{ textAlign: "center", marginBottom: "2rem", color: "#333" }}>
        Sản Phẩm Vợt Cầu Lông - DỮ LIỆU THẬT TỪ FIREBASE
      </h1>

      {loading ? (
        <p style={{ textAlign: "center", fontSize: "1.2rem" }}>
          Đang tải sản phẩm từ Firebase...
        </p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "2rem",
            padding: "0 1rem",
          }}
        >
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product} // ← QUAN TRỌNG: Truyền product vào ProductCard
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Products;
