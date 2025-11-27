// import React, { useState } from "react";
// import { useAuth } from "../context/AuthContext";
// import { useNavigate, Link } from "react-router-dom";

// const Login: React.FC = () => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [isLogin, setIsLogin] = useState(true);
//   const [fullName, setFullName] = useState("");
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);

//   const { login, register } = useAuth();
//   const navigate = useNavigate();

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setError("");
//     setLoading(true);

//     try {
//       if (isLogin) {
//         await login(email, password);
//       } else {
//         if (!fullName.trim()) {
//           throw new Error("Vui lòng nhập họ và tên");
//         }
//         await register(email, password, fullName);
//       }
//       navigate("/");
//     } catch (error: any) {
//       setError(error.message || "Có lỗi xảy ra. Vui lòng thử lại.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div style={loginPageStyle}>
//       <div style={loginContainerStyle}>
//         <div style={loginCardStyle}>
//           <h2 style={titleStyle}>{isLogin ? "Đăng nhập" : "Đăng ký"}</h2>

//           {error && <div style={errorMessageStyle}>{error}</div>}

//           <form onSubmit={handleSubmit} style={formStyle}>
//             {!isLogin && (
//               <div style={formGroupStyle}>
//                 <label style={labelStyle}>Họ và tên</label>
//                 <input
//                   type="text"
//                   value={fullName}
//                   onChange={(e) => setFullName(e.target.value)}
//                   required
//                   style={inputStyle}
//                   placeholder="Nhập họ và tên"
//                 />
//               </div>
//             )}

//             <div style={formGroupStyle}>
//               <label style={labelStyle}>Email</label>
//               <input
//                 type="email"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 required
//                 style={inputStyle}
//                 placeholder="Nhập email"
//               />
//             </div>

//             <div style={formGroupStyle}>
//               <label style={labelStyle}>Mật khẩu</label>
//               <input
//                 type="password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 required
//                 style={inputStyle}
//                 placeholder="Nhập mật khẩu"
//                 minLength={6}
//               />
//             </div>

//             <button type="submit" disabled={loading} style={submitBtnStyle}>
//               {loading ? "Đang xử lý..." : isLogin ? "Đăng nhập" : "Đăng ký"}
//             </button>
//           </form>

//           <div style={switchModeStyle}>
//             <p style={switchTextStyle}>
//               {isLogin ? "Chưa có tài khoản?" : "Đã có tài khoản?"}
//               <button
//                 type="button"
//                 onClick={() => {
//                   setIsLogin(!isLogin);
//                   setError("");
//                 }}
//                 style={switchBtnStyle}
//               >
//                 {isLogin ? "Đăng ký ngay" : "Đăng nhập"}
//               </button>
//             </p>
//           </div>

//           {isLogin && (
//             <div style={adminNoteStyle}>
//               <p style={adminNoteTextStyle}>
//                 <strong>Đăng nhập quản trị:</strong>
//                 <br />
//                 Email: admin@solutions.com
//               </p>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// // Styles
// const loginPageStyle: React.CSSProperties = {
//   minHeight: "100vh",
//   background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
//   display: "flex",
//   alignItems: "center",
//   justifyContent: "center",
//   padding: "2rem",
// };

// const loginContainerStyle: React.CSSProperties = {
//   width: "100%",
//   maxWidth: "400px",
// };

// const loginCardStyle: React.CSSProperties = {
//   background: "white",
//   padding: "2.5rem",
//   borderRadius: "15px",
//   boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
// };

// const titleStyle: React.CSSProperties = {
//   textAlign: "center",
//   margin: "0 0 2rem 0",
//   color: "#333",
//   fontSize: "1.8rem",
// };

// const formStyle: React.CSSProperties = {
//   display: "flex",
//   flexDirection: "column",
//   gap: "1.5rem",
// };

// const formGroupStyle: React.CSSProperties = {
//   display: "flex",
//   flexDirection: "column",
// };

// const labelStyle: React.CSSProperties = {
//   marginBottom: "0.5rem",
//   color: "#333",
//   fontWeight: "500",
// };

// const inputStyle: React.CSSProperties = {
//   padding: "0.75rem",
//   border: "1px solid #ddd",
//   borderRadius: "5px",
//   fontSize: "1rem",
//   transition: "border-color 0.3s",
// };

// const submitBtnStyle: React.CSSProperties = {
//   background: "linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)",
//   color: "white",
//   border: "none",
//   padding: "0.75rem",
//   borderRadius: "5px",
//   fontSize: "1.1rem",
//   fontWeight: "bold",
//   cursor: "pointer",
//   transition: "all 0.3s",
//   marginTop: "1rem",
// };

// const switchModeStyle: React.CSSProperties = {
//   textAlign: "center",
//   marginTop: "2rem",
//   paddingTop: "1.5rem",
//   borderTop: "1px solid #eee",
// };

// const switchTextStyle: React.CSSProperties = {
//   margin: 0,
//   color: "#666",
// };

// const switchBtnStyle: React.CSSProperties = {
//   background: "none",
//   border: "none",
//   color: "#1e3c72",
//   cursor: "pointer",
//   fontWeight: "bold",
//   marginLeft: "0.5rem",
//   fontSize: "1rem",
// };

// const errorMessageStyle: React.CSSProperties = {
//   background: "#fee",
//   color: "#c33",
//   padding: "0.75rem",
//   borderRadius: "5px",
//   marginBottom: "1rem",
//   border: "1px solid #fcc",
// };

// const adminNoteStyle: React.CSSProperties = {
//   marginTop: "1.5rem",
//   padding: "1rem",
//   background: "#f0f8ff",
//   borderRadius: "5px",
//   border: "1px solid #d1e7ff",
// };

// const adminNoteTextStyle: React.CSSProperties = {
//   margin: 0,
//   fontSize: "0.9rem",
//   color: "#333",
//   textAlign: "center",
// };

// // Add hover effects
// Object.assign(submitBtnStyle, {
//   ":hover": {
//     transform: "translateY(-2px)",
//     boxShadow: "0 5px 15px rgba(30, 60, 114, 0.3)",
//   },
//   ":disabled": {
//     background: "#ccc",
//     transform: "none",
//     boxShadow: "none",
//     cursor: "not-allowed",
//   },
// });

// Object.assign(switchBtnStyle, {
//   ":hover": {
//     textDecoration: "underline",
//   },
// });

// Object.assign(inputStyle, {
//   ":focus": {
//     outline: "none",
//     borderColor: "#1e3c72",
//     boxShadow: "0 0 0 2px rgba(30, 60, 114, 0.2)",
//   },
// });

// export default Login;

import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

const Login: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLogin, setIsLogin] = useState(true);
  const [fullName, setFullName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login, register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (isLogin) {
        await login(email, password);
      } else {
        if (!fullName.trim()) {
          throw new Error("Vui lòng nhập họ và tên");
        }
        await register(email, password, fullName);
      }
      navigate("/");
    } catch (error: any) {
      console.error("Auth error:", error);
      if (error.code === "auth/invalid-credential") {
        setError("Email hoặc mật khẩu không đúng");
      } else if (error.code === "auth/user-not-found") {
        setError("Tài khoản không tồn tại");
      } else if (error.code === "auth/wrong-password") {
        setError("Mật khẩu không đúng");
      } else if (error.code === "auth/email-already-in-use") {
        setError("Email đã được sử dụng");
      } else {
        setError(error.message || "Có lỗi xảy ra. Vui lòng thử lại.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={loginPageStyle}>
      <div style={loginContainerStyle}>
        <div style={loginCardStyle}>
          <h2 style={titleStyle}>{isLogin ? "Đăng nhập" : "Đăng ký"}</h2>

          {error && <div style={errorMessageStyle}>{error}</div>}

          <form onSubmit={handleSubmit} style={formStyle}>
            {!isLogin && (
              <div style={formGroupStyle}>
                <label style={labelStyle}>Họ và tên *</label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                  style={inputStyle}
                  placeholder="Nhập họ và tên"
                />
              </div>
            )}

            <div style={formGroupStyle}>
              <label style={labelStyle}>Email *</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={inputStyle}
                placeholder="Nhập email"
              />
            </div>

            <div style={formGroupStyle}>
              <label style={labelStyle}>Mật khẩu *</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={inputStyle}
                placeholder="Nhập mật khẩu"
                minLength={6}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{
                ...submitBtnStyle,
                ...(loading ? disabledBtnStyle : {}),
              }}
            >
              {loading ? "Đang xử lý..." : isLogin ? "Đăng nhập" : "Đăng ký"}
            </button>
          </form>

          <div style={switchModeStyle}>
            <p style={switchTextStyle}>
              {isLogin ? "Chưa có tài khoản?" : "Đã có tài khoản?"}
              <button
                type="button"
                onClick={() => {
                  setIsLogin(!isLogin);
                  setError("");
                }}
                style={switchBtnStyle}
              >
                {isLogin ? "Đăng ký ngay" : "Đăng nhập"}
              </button>
            </p>
          </div>

          {isLogin && (
            <div style={adminNoteStyle}>
              <p style={adminNoteTextStyle}>
                <strong>Đăng nhập quản trị:</strong>
                <br />
                Email: admin@badminton.com
                <br />
                Mật khẩu: (mật khẩu đã tạo trong Firebase)
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Styles
const loginPageStyle: React.CSSProperties = {
  minHeight: "100vh",
  background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "2rem",
};

const loginContainerStyle: React.CSSProperties = {
  width: "100%",
  maxWidth: "400px",
};

const loginCardStyle: React.CSSProperties = {
  background: "white",
  padding: "2.5rem",
  borderRadius: "15px",
  boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
};

const titleStyle: React.CSSProperties = {
  textAlign: "center",
  margin: "0 0 2rem 0",
  color: "#333",
  fontSize: "1.8rem",
};

const formStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "1.5rem",
};

const formGroupStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
};

const labelStyle: React.CSSProperties = {
  marginBottom: "0.5rem",
  color: "#333",
  fontWeight: "500",
};

const inputStyle: React.CSSProperties = {
  padding: "0.75rem",
  border: "1px solid #ddd",
  borderRadius: "5px",
  fontSize: "1rem",
  transition: "border-color 0.3s",
};

const submitBtnStyle: React.CSSProperties = {
  background: "linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)",
  color: "white",
  border: "none",
  padding: "0.75rem",
  borderRadius: "5px",
  fontSize: "1.1rem",
  fontWeight: "bold",
  cursor: "pointer",
  transition: "all 0.3s",
  marginTop: "1rem",
};

const disabledBtnStyle: React.CSSProperties = {
  background: "#ccc",
  cursor: "not-allowed",
  transform: "none",
};

const switchModeStyle: React.CSSProperties = {
  textAlign: "center",
  marginTop: "2rem",
  paddingTop: "1.5rem",
  borderTop: "1px solid #eee",
};

const switchTextStyle: React.CSSProperties = {
  margin: 0,
  color: "#666",
};

const switchBtnStyle: React.CSSProperties = {
  background: "none",
  border: "none",
  color: "#1e3c72",
  cursor: "pointer",
  fontWeight: "bold",
  marginLeft: "0.5rem",
  fontSize: "1rem",
};

const errorMessageStyle: React.CSSProperties = {
  background: "#fee",
  color: "#c33",
  padding: "0.75rem",
  borderRadius: "5px",
  marginBottom: "1rem",
  border: "1px solid #fcc",
};

const adminNoteStyle: React.CSSProperties = {
  marginTop: "1.5rem",
  padding: "1rem",
  background: "#f0f8ff",
  borderRadius: "5px",
  border: "1px solid #d1e7ff",
};

const adminNoteTextStyle: React.CSSProperties = {
  margin: 0,
  fontSize: "0.9rem",
  color: "#333",
  textAlign: "center",
};

// Add hover effects
const enhancedSubmitBtnStyle: React.CSSProperties = {
  ...submitBtnStyle,
};

const enhancedSwitchBtnStyle: React.CSSProperties = {
  ...switchBtnStyle,
};

const enhancedInputStyle: React.CSSProperties = {
  ...inputStyle,
};

export default Login;
