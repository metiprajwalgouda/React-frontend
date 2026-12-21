import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from "react";

const STORAGE_KEY = "poptech_bag";
const BagContext = createContext(null);

function readInitialBag() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function BagProvider({ children }) {
  const [bag, setBag] = useState(readInitialBag);
  const [toastMessage, setToastMessage] = useState("");
  const [toastVisible, setToastVisible] = useState(false);
  const [bagBounce, setBagBounce] = useState(false);
  const toastTimerRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bag));
    } catch {
      // Ignore storage quota errors
    }
  }, [bag]);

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
    (product) => {
      setBag((prev) => {
        const existing = prev.find((item) => item.id === product.id);
        if (existing) {
          return prev.map((item) =>
            item.id === product.id ? { ...item, qty: item.qty + 1 } : item
          );
        }
        return [...prev, { ...product, qty: 1 }];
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

  const totalCount = bag.reduce((sum, item) => sum + item.qty, 0);

  return (
    <BagContext.Provider
      value={{
        bag,
        totalCount,
        bagBounce,
        toastMessage,
        toastVisible,
        showToast,
        addItemToBag,
        updateQty,
        removeItem,
        clearBag,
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
