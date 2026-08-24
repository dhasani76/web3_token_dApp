import React, { useState } from "react";
import { Principal } from "@dfinity/principal";
import { token } from "../../../declarations/token";

function Balance({ loggedInPrincipal, symbol }) {
  const [inputValue, setInputValue] = useState("");
  const [balanceResult, setBalanceResult] = useState(null);
  const [queriedPrincipal, setQueriedPrincipal] = useState("");
  const [cryptoSymbol, setCryptoSymbol] = useState(symbol || "FRLX");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);

  const handlePasteMyPrincipal = () => {
    if (loggedInPrincipal) {
      setInputValue(loggedInPrincipal);
    }
  };

  async function handleCheckBalance() {
    setErrorMessage(null);
    setBalanceResult(null);

    const trimmedInput = inputValue.trim();
    if (!trimmedInput) {
      setErrorMessage("Please enter a Principal ID to inspect.");
      return;
    }

    let principal;
    try {
      principal = Principal.fromText(trimmedInput);
    } catch (err) {
      setErrorMessage("Invalid Principal ID. Please check the address format.");
      return;
    }

    setIsLoading(true);
    try {
      const balance = await token.balanceOf(principal);
      const sym = await token.getSymbol();
      setBalanceResult(balance.toString());
      setQueriedPrincipal(trimmedInput);
      setCryptoSymbol(sym || "FRLX");
    } catch (err) {
      console.error("Balance check error:", err);
      setErrorMessage("Failed to query balance: " + (err.message || "Canister error"));
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="card">
      <div className="card-header">
        <div className="card-title-group">
          <div className="card-icon balance-icon">🔍</div>
          <div>
            <h2>Balance Inspector</h2>
          </div>
        </div>
      </div>

      <p className="card-description">
        Inspect the token balance of any account on the network in real time.
      </p>

      <div className="form-group">
        <div className="form-label-row">
          <label className="form-label" htmlFor="balance-principal-id">Account Principal ID</label>
          {loggedInPrincipal && (
            <span className="form-hint">
              <span onClick={handlePasteMyPrincipal}>Use my account</span>
            </span>
          )}
        </div>
        <div className="input-wrapper">
          <input
            id="balance-principal-id"
            type="text"
            className="app-input mono"
            placeholder="Enter Principal ID"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            disabled={isLoading}
          />
        </div>
      </div>

      <button
        id="btn-request-balance"
        className="btn-primary"
        onClick={handleCheckBalance}
        disabled={isLoading || !inputValue}
      >
        {isLoading ? (
          <>
            <span className="spinner"></span>
            <span>Querying Canister...</span>
          </>
        ) : (
          "Check Balance"
        )}
      </button>

      {errorMessage && (
        <div className="alert alert-error">
          <span>⚠️</span>
          <span>{errorMessage}</span>
        </div>
      )}

      {balanceResult !== null && (
        <div className="result-box">
          <div className="result-label">Verified Balance</div>
          <div className="result-amount">
            {Number(balanceResult).toLocaleString()} {cryptoSymbol}
          </div>
          <div className="result-principal">{queriedPrincipal}</div>
        </div>
      )}
    </div>
  );
}

export default Balance;