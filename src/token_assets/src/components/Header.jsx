import React, { useState } from "react";

function Header({ loggedInPrincipal, userBalance, symbol, isBalanceLoading, onRefresh }) {
  const [copied, setCopied] = useState(false);

  const shortenPrincipal = (text) => {
    if (!text) return "Connecting...";
    if (text.length <= 15) return text;
    return `${text.slice(0, 6)}...${text.slice(-5)}`;
  };

  const handleCopy = () => {
    if (!loggedInPrincipal) return;
    navigator.clipboard.writeText(loggedInPrincipal);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <header className="site-header">
      <div className="brand-group">
        <div className="brand-icon">💎</div>
        <div className="brand-details">
          <h1>
            FronLex <span className="brand-tag">{symbol || "FRLX"}</span>
          </h1>
        </div>
      </div>

      <div className="header-right">
        <div className="network-badge">
          <span className="pulse-dot"></span>
          <span>Internet Computer</span>
        </div>

        {loggedInPrincipal && (
          <div className="principal-chip" title={loggedInPrincipal}>
            <span>{shortenPrincipal(loggedInPrincipal)}</span>
            <button 
              className={`copy-btn ${copied ? "copied" : ""}`}
              onClick={handleCopy}
              title="Copy Principal ID"
            >
              {copied ? "✓ Copied" : "Copy"}
            </button>
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;