import React, { useState } from "react";

export function evaluatePassword(val) {
  const checks = {
    len: val.length >= 8,
    upper: /[A-Z]/.test(val),
    lower: /[a-z]/.test(val),
    num: /[0-9]/.test(val),
    spec: /[^A-Za-z0-9\s]/.test(val),
  };
  const score = Object.values(checks).filter(Boolean).length;
  const allMet = score === 5 && !/\s/.test(val);

  let width = "0%";
  let color = "transparent";
  let label = "";
  if (val) {
    if (score <= 2) {
      width = "33%";
      color = "#c25b4e";
      label = "Weak";
    } else if (score <= 4) {
      width = "66%";
      color = "#c78b36";
      label = "Fair";
    } else {
      width = "100%";
      color = "#198754";
      label = "Strong";
    }
  }

  return { checks, allMet, width, color, label };
}

function PasswordField({
  id,
  name,
  label,
  placeholder,
  value,
  onChange,
  validationClass = "",
  invalidFeedback,
  validFeedback,
  showStrength = false,
}) {
  const [visible, setVisible] = useState(false);
  const strength = showStrength ? evaluatePassword(value) : null;

  return (
    <>
      <label className="form-label fw-semibold small" htmlFor={id}>
        {label}
      </label>
      <div className="password-wrap">
        <input
          className={`form-control${validationClass}`}
          id={id}
          name={name}
          type={visible ? "text" : "password"}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required
        />
        <button
          type="button"
          className="password-toggle"
          aria-label={visible ? "Hide password" : "Show password"}
          onClick={() => setVisible((prev) => !prev)}
        >
          {visible ? "Hide" : "Show"}
        </button>
      </div>
      {invalidFeedback && (
        <div className="invalid-feedback d-block">
          {validationClass.includes("is-invalid") ? invalidFeedback : null}
        </div>
      )}
      {validFeedback && validationClass.includes("is-valid") && (
        <div className="valid-feedback d-block">{validFeedback}</div>
      )}

      {showStrength && strength && (
        <>
          <div className="strength-meter">
            <div className="strength-track">
              <div
                className="strength-fill"
                style={{
                  width: strength.width,
                  backgroundColor: strength.color,
                }}
              />
            </div>
            <span className="strength-label">{strength.label}</span>
          </div>
          <ul className="password-rules">
            <li className={strength.checks.len ? "is-met" : ""}>8+ characters</li>
            <li className={strength.checks.upper ? "is-met" : ""}>Uppercase (A-Z)</li>
            <li className={strength.checks.lower ? "is-met" : ""}>Lowercase (a-z)</li>
            <li className={strength.checks.num ? "is-met" : ""}>Number (0-9)</li>
            <li className={strength.checks.spec ? "is-met" : ""}>Special character (!@#$...)</li>
          </ul>
        </>
      )}
    </>
  );
}

export default PasswordField;
