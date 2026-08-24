import React, { useState } from "react";
import { canisterId, createActor } from "../../../declarations/token";
import { AuthClient } from "@dfinity/auth-client";

function Faucet({ userPrincipal, onClaimSuccess, symbol }) {
  const [isLoading, setIsLoading] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const [hasClaimed, setHasClaimed] = useState(false);

  async function handleClaim() {
    setIsLoading(true);
    setFeedback(null);
    try {
      const authClient = await AuthClient.create();
      const identity = await authClient.getIdentity();
      const authenticatedCanister = createActor(canisterId, {
        agentOptions: {
          identity,
        },
      });

      const result = await authenticatedCanister.payOut();
      const success = result.toLowerCase().includes("success") || result.toLowerCase().includes("claimed");
      
      setFeedback(result);
      setIsSuccess(success);

      if (success) {
        setHasClaimed(true);
        if (onClaimSuccess) {
          onClaimSuccess();
        }
      } else if (result.includes("already claimed")) {
        setHasClaimed(true);
      }
    } catch (err) {
      console.error("Faucet error:", err);
      setFeedback("Failed to claim: " + (err.message || "Canister error"));
      setIsSuccess(false);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="card">
      <div className="card-header">
        <div className="card-title-group">
          <div className="card-icon faucet-icon">🚰</div>
          <div>
            <h2>Token Faucet</h2>
          </div>
        </div>
        <span className={`card-badge ${hasClaimed ? "claimed" : "available"}`}>
          {hasClaimed ? "Claimed" : "10,000 FRLX Free"}
        </span>
      </div>

      <p className="card-description">
        Claim <strong>10,000 {symbol || "FRLX"}</strong> starter tokens directly to your connected account principal on the Internet Computer network.
      </p>

      <button
        id="btn-payout"
        className="btn-primary btn-faucet"
        onClick={handleClaim}
        disabled={isLoading || hasClaimed}
      >
        {isLoading ? (
          <>
            <span className="spinner"></span>
            <span>Processing Claim...</span>
          </>
        ) : hasClaimed ? (
          "✓ Faucet Claimed"
        ) : (
          `Request 10,000 ${symbol || "FRLX"}`
        )}
      </button>

      {feedback && (
        <div className={`alert ${isSuccess ? "alert-success" : "alert-info"}`}>
          <span>{isSuccess ? "🎉" : "ℹ️"}</span>
          <span>{feedback}</span>
        </div>
      )}
    </div>
  );
}

export default Faucet;