import React, { useState } from "react";
import { canisterId, createActor } from "../../../declarations/token";
import { Principal } from "@dfinity/principal";
import { AuthClient } from "@dfinity/auth-client";

function Transfer({ userBalance, symbol, onTransferSuccess, loggedInPrincipal }) {
  const [receiverId, setReceiverId] = useState("");
  const [amount, setAmount] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleMaxClick = () => {
    if (userBalance !== undefined && userBalance !== null) {
      setAmount(userBalance.toString());
    }
  };

  const handlePresetClick = (presetAmount) => {
    setAmount(presetAmount.toString());
  };

  const handleSelfPaste = () => {
    if (loggedInPrincipal) {
      setReceiverId(loggedInPrincipal);
    }
  };

  async function handleTransfer() {
    setFeedback(null);

    // 1. Validation
    const trimmedId = receiverId.trim();
    if (!trimmedId) {
      setFeedback("Please enter a destination Principal ID.");
      setIsSuccess(false);
      return;
    }

    let recipientPrincipal;
    try {
      recipientPrincipal = Principal.fromText(trimmedId);
    } catch (err) {
      setFeedback("Invalid Principal ID format. Please check the address.");
      setIsSuccess(false);
      return;
    }

    const numAmount = Number(amount);
    if (isNaN(numAmount) || numAmount <= 0) {
      setFeedback("Please enter a valid amount greater than 0.");
      setIsSuccess(false);
      return;
    }

    if (userBalance !== undefined && numAmount > userBalance) {
      setFeedback(`Insufficient funds. Your current balance is ${userBalance.toLocaleString()} ${symbol || "FRLX"}.`);
      setIsSuccess(false);
      return;
    }

    setIsLoading(true);
    try {
      const authClient = await AuthClient.create();
      const identity = await authClient.getIdentity();
      const authenticatedCanister = createActor(canisterId, {
        agentOptions: {
          identity,
        },
      });

      const result = await authenticatedCanister.transfer(recipientPrincipal, numAmount);
      const success = result.toLowerCase().includes("success");
      
      setFeedback(result);
      setIsSuccess(success);

      if (success) {
        setAmount("");
        if (onTransferSuccess) {
          onTransferSuccess();
        }
      }
    } catch (err) {
      console.error("Transfer error:", err);
      setFeedback("Transfer failed: " + (err.message || "Canister error"));
      setIsSuccess(false);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="card">
      <div className="card-header">
        <div className="card-title-group">
          <div className="card-icon transfer-icon">💸</div>
          <div>
            <h2>Transfer Tokens</h2>
          </div>
        </div>
      </div>

      <p className="card-description">
        Send {symbol || "FRLX"} tokens instantly to any Internet Computer principal account.
      </p>

      <div className="form-group">
        <div className="form-label-row">
          <label className="form-label" htmlFor="transfer-to-id">To Recipient</label>
          {loggedInPrincipal && (
            <span className="form-hint">
              <span onClick={handleSelfPaste}>Send to self (test)</span>
            </span>
          )}
        </div>
        <div className="input-wrapper">
          <input
            type="text"
            id="transfer-to-id"
            className="app-input mono"
            placeholder="e.g. 2vxsx-fae...-cai"
            value={receiverId}
            onChange={(e) => setReceiverId(e.target.value)}
            disabled={isLoading}
          />
        </div>
      </div>

      <div className="form-group">
        <div className="form-label-row">
          <label className="form-label" htmlFor="amount">Amount ({symbol || "FRLX"})</label>
          {userBalance !== undefined && (
            <span className="form-hint">
              Available: <strong>{userBalance.toLocaleString()} {symbol || "FRLX"}</strong>
            </span>
          )}
        </div>
        <div className="input-wrapper">
          <input
            type="number"
            id="amount"
            className="app-input"
            placeholder="0"
            min="1"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            disabled={isLoading}
          />
          <button 
            type="button" 
            className="input-suffix-btn"
            onClick={handleMaxClick}
            disabled={isLoading || !userBalance}
          >
            MAX
          </button>
        </div>
        <div className="preset-chips">
          <button type="button" className="preset-chip" onClick={() => handlePresetClick(100)}>+100</button>
          <button type="button" className="preset-chip" onClick={() => handlePresetClick(500)}>+500</button>
          <button type="button" className="preset-chip" onClick={() => handlePresetClick(1000)}>+1,000</button>
          <button type="button" className="preset-chip" onClick={() => handlePresetClick(5000)}>+5,000</button>
        </div>
      </div>

      <button
        id="btn-transfer"
        className="btn-primary btn-emerald"
        onClick={handleTransfer}
        disabled={isLoading || !receiverId || !amount}
      >
        {isLoading ? (
          <>
            <span className="spinner"></span>
            <span>Transferring Tokens...</span>
          </>
        ) : (
          `Send ${amount ? Number(amount).toLocaleString() : ""} ${symbol || "FRLX"}`
        )}
      </button>

      {feedback && (
        <div className={`alert ${isSuccess ? "alert-success" : "alert-error"}`}>
          <span>{isSuccess ? "✓" : "⚠️"}</span>
          <span>{feedback}</span>
        </div>
      )}
    </div>
  );
}

export default Transfer;