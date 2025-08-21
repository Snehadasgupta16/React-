import React, { useId } from "react";

// Our reusable CurrencyInput component
function CurrencyInput({
  label = "Amount",              // (1) Label text shown above input
  amount = "",                   // (2) Current value inside input box
  onAmountChange,                // (3) Function called when input changes
  selectCurrency = "usd",        // (4) Currently selected currency in dropdown
  currencyOptions = ["usd", "eur", "inr", "jpy"], // (5) List of dropdown options
  onCurrencyChange,              // (6) Function called when dropdown changes
  amountDisable = false,         // (7) If true, disables amount input
  currencyDisable = false,       // (8) If true, disables dropdown
}) {
    const amountInput=useId()
  return (
    
    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
      
      {/* Label for amount input */}
      <label
        htmlFor={amountInput}
        style={{
          color: "rgba(0,0,0,0.6)",
          fontSize: "13px",
          marginBottom: "6px",
          display: "inline-block",
        }}
      >
        {label}
      </label>

      {/* Input box for entering amount */}
      <input
        id={amountInput}
        type="number"
        placeholder="Amount"
        value={amount}                     // (2) Value comes from "amount" prop
        disabled={amountDisable}           // (7) Disable input if true
        onChange={(e) =>
          onAmountChange && onAmountChange(Number(e.target.value)) 
          // (3) When user types, call onAmountChange with new value
        }
        style={{
          padding: "8px 12px",
          borderRadius: "8px",
          border: "1px solid #ddd",
          fontSize: "14px",
          outline: "none",
          background: amountDisable ? "#f0f0f0" : "#fff",
          color: amountDisable ? "#999" : "#000",
        }}
      />

      {/* Dropdown for selecting currency */}

      {/* // currencyOptions → defines what choices exist.
      //selectCurrency → defines which choice is currently picked. */}
      <select
        value={selectCurrency}             // (4) Shows currently selected currency
        disabled={currencyDisable}         // (8) Disable dropdown if true
        onChange={(e) =>
            // (6) When user selects a currency, call onCurrencyChange
          onCurrencyChange && onCurrencyChange(e.target.value)
        // Writing onAmountChange && onAmountChange(...) means:
        // =>If it exists, call it.
        // =>If it doesn’t exist, do nothing (so no error).
         
        }
        style={{
          padding: "6px 10px",
          borderRadius: "8px",
          border: "1px solid #ddd",
          background: "#f3f4f6",
          fontSize: "14px",
          cursor: currencyDisable ? "not-allowed" : "pointer",
          outline: "none",
          color: currencyDisable ? "#aaa" : "#000",
        }}
      >
        {/* Render each currency option dynamically using map and keep in <option> tag*/}
        {currencyOptions.map((currency) => (
            
            // React needs the key={currency} so it can uniquely track each <option>.
          <option key={currency} value={currency}>
            {currency.toUpperCase()}   {/* Show in uppercase like USD, EUR */}
          </option>
        ))}
      </select>
    </div>
  );
}

export default CurrencyInput;
