import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from "react";

const BAG_KEY = "poptech_bag";
const WISHLIST_KEY = "poptech_wishlist";
const ORDERS_KEY = "poptech_orders";
const BagContext = createContext(null);

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

export function BagProvider({ children }) {
  const [bag, setBag] = useState(() => readStorage(BAG_KEY, []));
  const [wishlist, setWishlist] = useState(() => readStorage(WISHLIST_KEY, []));
  const [orders, setOrders] = useState(() => readStorage(ORDERS_KEY, []));
  const [toastMessage, setToastMessage] = useState("");
  const [toastVisible, setToastVisible] = useState(false);
  const [bagBounce, setBagBounce] = useState(false);
  const toastTimerRef = useRef(null);

  useEffect(() => {
    writeStorage(BAG_KEY, bag);
  }, [bag]);

  useEffect(() => {
    writeStorage(WISHLIST_KEY, wishlist);
  }, [wishlist]);

  useEffect(() => {
    writeStorage(ORDERS_KEY, orders);
  }, [orders]);

  const showToast = useCallback((message) => {
    setToastMessage(message);
    setToastVisible(true);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastVisible(false);
    }, 2500);
  }, []);

  const triggerBounce = useCallback(() => {
    setBagBounce(false);
    requestAnimationFrame(() => setBagBounce(true));
  }, []);

  const addItemToBag = useCallback(
    (product, qtyToAdd = 1) => {
      setBag((prev) => {
        const existing = prev.find((item) => item.id === product.id);
        if (existing) {
          return prev.map((item) =>
            item.id === product.id ? { ...item, qty: item.qty + qtyToAdd } : item
          );
        }
        return [...prev, { ...product, qty: qtyToAdd }];
      });
      triggerBounce();
      showToast(`Added ${product.name} to bag`);
    },
    [showToast, triggerBounce]
  );

  const updateQty = useCallback(
    (id, delta) => {
      setBag((prev) =>
        prev
          .map((item) =>
            item.id === id ? { ...item, qty: item.qty + delta } : item
          )
          .filter((item) => item.qty > 0)
      );
      triggerBounce();
    },
    [triggerBounce]
  );

  const removeItem = useCallback((id) => {
    setBag((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const clearBag = useCallback(() => {
    setBag([]);
    triggerBounce();
  }, [triggerBounce]);

  const toggleWishlist = useCallback(
    (product) => {
      setWishlist((prev) => {
        const exists = prev.some((item) => item.id === product.id);
        if (exists) {
          showToast(`Removed ${product.name} from wishlist`);
          return prev.filter((item) => item.id !== product.id);
        }
        showToast(`Saved ${product.name} to wishlist`);
        return [...prev, product];
      });
    },
    [showToast]
  );

  const isInWishlist = useCallback(
    (id) => wishlist.some((item) => item.id === id),
    [wishlist]
  );

  const placeOrder = useCallback(
    ({ shipping, paymentMethod }) => {
      const subtotal = bag.reduce((sum, item) => sum + item.price * item.qty, 0);
      const delivery = subtotal >= 999 ? 0 : 79;
      const newOrder = {
        id: `PT-${Math.floor(100000 + Math.random() * 900000)}`,
        date: new Date().toLocaleDateString("en-IN", {
          day: "numeric",
          month: "short",
          year: "numeric",
        }),
        status: "Confirmed",
        items: bag,
        subtotal,
        delivery,
        total: subtotal + delivery,
        shipping,
        paymentMethod,
      };
      setOrders((prev) => [newOrder, ...prev]);
      setBag([]);
      triggerBounce();
      return newOrder;
    },
    [bag, triggerBounce]
  );

  const totalCount = bag.reduce((sum, item) => sum + item.qty, 0);

  return (
    <BagContext.Provider
      value={{
        bag,
        totalCount,
        bagBounce,
        toastMessage,
        toastVisible,
        wishlist,
        orders,
        showToast,
        addItemToBag,
        updateQty,
        removeItem,
        clearBag,
        toggleWishlist,
        isInWishlist,
        placeOrder,
      }}
    >
      {children}
    </BagContext.Provider>
  );
}

export function useBag() {
  const ctx = useContext(BagContext);
  if (!ctx) throw new Error("useBag must be used within a BagProvider");
  return ctx;
}
