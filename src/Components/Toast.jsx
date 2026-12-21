import React from "react";
import { useBag } from "../Context/BagContext";

function Toast() {
  const { toastMessage, toastVisible } = useBag();

  return (
    <div
      className={`poptech-toast${toastVisible ? " is-visible" : ""}`}
      role="status"
      aria-live="polite"
    >
      {toastMessage}
    </div>
  );
}

export default Toast;
