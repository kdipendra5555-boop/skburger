import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const CartContext = createContext(null);

const CART_KEY = "foodrush_cart";
const CUSTOMER_KEY = "foodrush_customer";

const defaultCustomer = {
  name: "",
  phone: "",
  address: "",
};

export function CartProvider({ children }) {

  // Load cart from Local Storage
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem(CART_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Load customer details from Local Storage
  const [customer, setCustomer] = useState(() => {
    try {
      const saved = localStorage.getItem(CUSTOMER_KEY);

      return saved
        ? { ...defaultCustomer, ...JSON.parse(saved) }
        : defaultCustomer;
    } catch {
      return defaultCustomer;
    }
  });

  // Save cart automatically
  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);

  // Save customer automatically
  useEffect(() => {
    localStorage.setItem(CUSTOMER_KEY, JSON.stringify(customer));
  }, [customer]);

  // Add to cart
  const addToCart = (food) => {
    setCart((prev) => {
      const existing = prev.find(
        (item) => String(item.id) === String(food.id)
      );

      if (existing) {
        return prev.map((item) =>
          String(item.id) === String(food.id)
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prev, { ...food, quantity: 1 }];
    });
  };

  // Increase quantity
  const increaseQuantity = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        String(item.id) === String(id)
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // Decrease quantity
  const decreaseQuantity = (id) => {
    setCart((prev) =>
      prev
        .map((item) =>
          String(item.id) === String(id)
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Remove item
  const removeFromCart = (id) => {
    setCart((prev) =>
      prev.filter(
        (item) => String(item.id) !== String(id)
      )
    );
  };

  // Clear cart
  const clearCart = () => {
    setCart([]);
  };

  // Total quantity
  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Total amount
  const totalPrice = cart.reduce(
    (total, item) => total + Number(item.price) * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        customer,
        setCustomer,
        addToCart,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
        clearCart,
        totalItems,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
};