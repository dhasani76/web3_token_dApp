import React, { useState, useEffect, useCallback } from "react";
import { Principal } from "@dfinity/principal";
import { token } from "../../../declarations/token";
import Header from "./Header";
import Faucet from "./Faucet";
import Balance from "./Balance";
import Transfer from "./Transfer";

function App({ loggedInPrincipal }) {
  const [userBalance, setUserBalance] = useState(0);
  const [symbol, setSymbol] = useState("FRLX");
  const [isBalanceLoading, setIsBalanceLoading] = useState(false);

  const fetchBalance = useCallback(async () => {
    if (!loggedInPrincipal) return;
    setIsBalanceLoading(true);
    try {
      const userP = Principal.fromText(loggedInPrincipal);
      const [bal, sym] = await Promise.all([
        token.balanceOf(userP),
        token.getSymbol()
      ]);
      setUserBalance(Number(bal));
      if (sym) setSymbol(sym);
    } catch (err) {
      console.error("Failed to load user balance:", err);
    } finally {
      setIsBalanceLoading(false);
    }
  }, [loggedInPrincipal]);

  useEffect(() => {
    fetchBalance();
  }, [fetchBalance]);

  return (
    <div className="app-container">
      <Header 
        loggedInPrincipal={loggedInPrincipal} 
        userBalance={userBalance} 
        symbol={symbol}
        isBalanceLoading={isBalanceLoading}
        onRefresh={fetchBalance}
      />

      {/* Hero Balance & Live Overview Banner */}
      <section className="hero-banner">
        <div className="hero-balance-info">
          <div className="hero-label">
            <span>⚡</span>
            <span>Your Available Balance</span>
          </div>
          <div className="hero-balance-value">
            {isBalanceLoading ? (
              <span>Loading...</span>
            ) : (
              <>
                <span>{userBalance.toLocaleString()}</span>
                <span className="hero-symbol">{symbol}</span>
              </>
            )}
          </div>
          <div className="hero-meta">
            <div className="hero-meta-item">
              Network: <span>Internet Computer</span>
            </div>
            <div className="hero-meta-item">
              Decimals: <span>0</span>
            </div>
          </div>
        </div>

        <div className="hero-actions">
          <button 
            className={`refresh-btn ${isBalanceLoading ? "spinning" : ""}`} 
            onClick={fetchBalance}
            disabled={isBalanceLoading}
            title="Refresh Balance"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/>
            </svg>
            <span>{isBalanceLoading ? "Syncing..." : "Sync Balance"}</span>
          </button>
        </div>
      </section>

      {/* Dashboard Grid */}
      <main className="dashboard-grid">
        <Faucet 
          userPrincipal={loggedInPrincipal} 
          onClaimSuccess={fetchBalance}
          symbol={symbol}
          userBalance={userBalance}
        />
        <Transfer 
          userBalance={userBalance} 
          symbol={symbol}
          onTransferSuccess={fetchBalance}
          loggedInPrincipal={loggedInPrincipal}
        />
        <Balance 
          loggedInPrincipal={loggedInPrincipal}
          symbol={symbol}
        />
      </main>

      <footer className="site-footer">
        <p>FronLex Token Protocol • Built on the <a href="https://internetcomputer.org" target="_blank" rel="noreferrer">Internet Computer</a></p>
      </footer>
    </div>
  );
}

export default App;