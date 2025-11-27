import React, { createContext, useContext, useEffect, useState } from "react";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  User as FirebaseUser,
} from "firebase/auth";
import { doc, getDoc, setDoc, updateDoc } from "firebase/firestore";
import { auth, db } from "../firebase/config";
import { User } from "../types";

interface AuthContextType {
  currentUser: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (
    email: string,
    password: string,
    fullName: string
  ) => Promise<void>;
  logout: () => Promise<void>;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const useAuth = () => useContext(AuthContext);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const login = async (email: string, password: string) => {
    try {
      const result = await signInWithEmailAndPassword(auth, email, password);
      const userDoc = await getDoc(doc(db, "users", result.user.uid));

      let userData: User;

      if (userDoc.exists()) {
        userData = { uid: result.user.uid, ...userDoc.data() } as User;

        // Ensure admin role for admin email
        if (email === "admin@badminton.com" && userData.role !== "admin") {
          await updateDoc(doc(db, "users", result.user.uid), {
            role: "admin",
            displayName: userData.displayName || "Administrator",
          });
          userData.role = "admin";
        }
      } else {
        // Create new user document
        const role = email === "admin@badminton.com" ? "admin" : "user";
        const displayName =
          email === "admin@badminton.com" ? "Administrator" : "";

        userData = {
          uid: result.user.uid,
          email,
          displayName: displayName,
          role: role,
          createdAt: new Date(),
        };

        await setDoc(doc(db, "users", result.user.uid), userData);
      }

      setCurrentUser(userData);
    } catch (error: any) {
      console.error("Login error:", error);
      throw error;
    }
  };

  const register = async (
    email: string,
    password: string,
    fullName: string
  ) => {
    const result = await createUserWithEmailAndPassword(auth, email, password);

    // Auto-set admin role for admin email
    const role = email === "admin@badminton.com" ? "admin" : "user";

    const userData = {
      uid: result.user.uid,
      email,
      displayName: fullName,
      role: role,
      createdAt: new Date(),
    };

    await setDoc(doc(db, "users", result.user.uid), userData);
    setCurrentUser(userData);
  };

  const logout = async () => {
    await signOut(auth);
    setCurrentUser(null);
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(
      auth,
      async (user: FirebaseUser | null) => {
        if (user) {
          const userDoc = await getDoc(doc(db, "users", user.uid));
          if (userDoc.exists()) {
            let userData = { uid: user.uid, ...userDoc.data() } as User;

            // Ensure admin role for admin email on page reload
            if (
              user.email === "admin@badminton.com" &&
              userData.role !== "admin"
            ) {
              await updateDoc(doc(db, "users", user.uid), {
                role: "admin",
                displayName: userData.displayName || "Administrator",
              });
              userData.role = "admin";
            }

            setCurrentUser(userData);
          } else {
            // Create user document if it doesn't exist
            const role =
              user.email === "admin@badminton.com" ? "admin" : "user";
            const displayName =
              user.email === "admin@badminton.com" ? "Administrator" : "";

            const userData = {
              uid: user.uid,
              email: user.email || "",
              displayName: displayName,
              role: role,
              createdAt: new Date(),
            };

            await setDoc(doc(db, "users", user.uid), userData);
            setCurrentUser(userData);
          }
        } else {
          setCurrentUser(null);
        }
        setLoading(false);
      }
    );

    return unsubscribe;
  }, []);

  const value = {
    currentUser,
    login,
    register,
    logout,
    loading,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
