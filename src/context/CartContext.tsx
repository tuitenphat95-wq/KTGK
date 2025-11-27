// import React, { createContext, useContext, useReducer } from "react";
// import { CartItem, Product } from "../types";

// interface CartState {
//   items: CartItem[];
//   total: number;
// }

// type CartAction =
//   | { type: "ADD_ITEM"; payload: Product }
//   | { type: "REMOVE_ITEM"; payload: string }
//   | { type: "UPDATE_QUANTITY"; payload: { id: string; quantity: number } }
//   | { type: "CLEAR_CART" };

// const CartContext = createContext<{
//   state: CartState;
//   dispatch: React.Dispatch<CartAction>;
// } | null>(null);

// const cartReducer = (state: CartState, action: CartAction): CartState => {
//   switch (action.type) {
//     case "ADD_ITEM":
//       const existingItem = state.items.find(
//         (item) => item.product.id === action.payload.id
//       );
//       if (existingItem) {
//         const updatedItems = state.items.map((item) =>
//           item.product.id === action.payload.id
//             ? { ...item, quantity: item.quantity + 1 }
//             : item
//         );
//         return {
//           ...state,
//           items: updatedItems,
//           total: updatedItems.reduce(
//             (sum, item) => sum + item.product.price * item.quantity,
//             0
//           ),
//         };
//       } else {
//         const newItems = [
//           ...state.items,
//           { product: action.payload, quantity: 1 },
//         ];
//         return {
//           ...state,
//           items: newItems,
//           total: newItems.reduce(
//             (sum, item) => sum + item.product.price * item.quantity,
//             0
//           ),
//         };
//       }

//     case "REMOVE_ITEM":
//       const filteredItems = state.items.filter(
//         (item) => item.product.id !== action.payload
//       );
//       return {
//         ...state,
//         items: filteredItems,
//         total: filteredItems.reduce(
//           (sum, item) => sum + item.product.price * item.quantity,
//           0
//         ),
//       };

//     case "UPDATE_QUANTITY":
//       const updatedItems = state.items
//         .map((item) =>
//           item.product.id === action.payload.id
//             ? { ...item, quantity: action.payload.quantity }
//             : item
//         )
//         .filter((item) => item.quantity > 0);

//       return {
//         ...state,
//         items: updatedItems,
//         total: updatedItems.reduce(
//           (sum, item) => sum + item.product.price * item.quantity,
//           0
//         ),
//       };

//     case "CLEAR_CART":
//       return {
//         items: [],
//         total: 0,
//       };

//     default:
//       return state;
//   }
// };

// export const CartProvider: React.FC<{ children: React.ReactNode }> = ({
//   children,
// }) => {
//   const [state, dispatch] = useReducer(cartReducer, { items: [], total: 0 });

//   return (
//     <CartContext.Provider value={{ state, dispatch }}>
//       {children}
//     </CartContext.Provider>
//   );
// };

// export const useCart = () => {
//   const context = useContext(CartContext);
//   if (!context) {
//     throw new Error("useCart must be used within a CartProvider");
//   }
//   return context;
// };
import React, { createContext, useContext, useReducer } from "react";
import { CartItem, Product } from "../types";

interface CartState {
  items: CartItem[];
  total: number;
}

type CartAction =
  | { type: "ADD_ITEM"; payload: Product }
  | { type: "REMOVE_ITEM"; payload: string }
  | { type: "UPDATE_QUANTITY"; payload: { id: string; quantity: number } }
  | { type: "CLEAR_CART" };

const CartContext = createContext<{
  state: CartState;
  dispatch: React.Dispatch<CartAction>;
} | null>(null);

const cartReducer = (state: CartState, action: CartAction): CartState => {
  console.log("Cart Action:", action.type, action.payload);

  switch (action.type) {
    case "ADD_ITEM":
      // FIX: Sử dụng product.id hoặc fallback nếu không có
      const productId = action.payload.id;
      if (!productId) {
        console.error("Product missing ID:", action.payload);
        return state;
      }

      const existingItem = state.items.find(
        (item) => item.product.id === productId
      );

      if (existingItem) {
        const updatedItems = state.items.map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
        const newState = {
          ...state,
          items: updatedItems,
          total: updatedItems.reduce(
            (sum, item) => sum + item.product.price * item.quantity,
            0
          ),
        };
        console.log("Updated cart:", newState);
        return newState;
      } else {
        const newItems = [
          ...state.items,
          { product: action.payload, quantity: 1 },
        ];
        const newState = {
          ...state,
          items: newItems,
          total: newItems.reduce(
            (sum, item) => sum + item.product.price * item.quantity,
            0
          ),
        };
        console.log("Added new item to cart:", newState);
        return newState;
      }

    case "REMOVE_ITEM":
      const filteredItems = state.items.filter(
        (item) => item.product.id !== action.payload
      );
      const removeState = {
        ...state,
        items: filteredItems,
        total: filteredItems.reduce(
          (sum, item) => sum + item.product.price * item.quantity,
          0
        ),
      };
      console.log("After remove:", removeState);
      return removeState;

    case "UPDATE_QUANTITY":
      const updatedItems = state.items
        .map((item) =>
          item.product.id === action.payload.id
            ? { ...item, quantity: action.payload.quantity }
            : item
        )
        .filter((item) => item.quantity > 0);

      const updateState = {
        ...state,
        items: updatedItems,
        total: updatedItems.reduce(
          (sum, item) => sum + item.product.price * item.quantity,
          0
        ),
      };
      console.log("After quantity update:", updateState);
      return updateState;

    case "CLEAR_CART":
      console.log("Cart cleared");
      return {
        items: [],
        total: 0,
      };

    default:
      return state;
  }
};

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [state, dispatch] = useReducer(cartReducer, { items: [], total: 0 });

  return (
    <CartContext.Provider value={{ state, dispatch }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
