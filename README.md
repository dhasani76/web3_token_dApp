# 💎 FronLex ($FRLX) — Web3 Token dApp

Full-stack cryptocurrency token portal built on the **Internet Computer (ICP)** protocol. Features a custom **Motoko** backend canister, Internet Identity authentication, and a **Web3 dashboard** in React.

![FronLex dApp UI](./docs/screenshot.jpg)

---

## 🚀 Features

- **💎 Custom Token Canister**: Native Motoko token actor with a total supply of **1,000,000,000 $FRLX**.
- **🚰 On-Demand Token Faucet**: 1-click claim of **10,000 $FRLX** starter tokens for new users with dedicated claim state tracking to prevent duplicate claims.
- **💸 Instant Token Transfers**: Safe and validated token transfers between Principal IDs with smart controls:
  - **MAX Button**: Auto-fills full available balance.
  - **Quick Amount Chips**: Rapid presets (+100, +500, +1,000, +5,000).
  - **"Send to Self" Helper**: Quick testing helper.
- **🔍 Real-Time Balance Inspector**: Query the live balance of any Principal account on the network, with formatted numerical output and "Use my account" shortcut.
- **⚡ Live Account Bar & Hero Banner**: 
  - Authenticated Principal ID with **1-click Copy-to-Clipboard** (`✓ Copied` visual feedback).
  - Live auto-updating available balance with manual sync action.

---

## 🛠️ Architecture & Tech Stack

```
token/
├── src/
│   ├── token/                   # Backend Motoko Canister
│   │   └── main.mo              # Token logic, balances, faucet, transfer, state persistence
│   └── token_assets/            # Frontend Web3 dApp
│       ├── assets/
│       │   └── main.css         # Glassmorphic CSS design system & micro-interactions
│       └── src/
│           ├── components/
│           │   ├── App.jsx      # Global state, balance syncing, and layout grid
│           │   ├── Header.jsx   # Topbar, network badge, and 1-click copy principal
│           │   ├── Faucet.jsx   # Faucet claim card with status badges & spinners
│           │   ├── Transfer.jsx # Validated token transfer card with MAX & preset chips
│           │   └── Balance.jsx  # Balance inspector with verified result card
│           ├── index.html       # HTML entry with Google Fonts (Outfit & Inter)
│           └── index.jsx        # Internet Identity auth initialization
├── dfx.json                     # DFINITY canister configuration
├── package.json                 # Dependencies & build scripts
└── webpack.config.js            # Webpack 5 bundle configuration
```

- **Canister Engine**: Motoko, DFINITY Canister SDK (`dfx`)
- **Frontend**: React 16+, Webpack 5, CSS3 Custom Properties
- **Authentication**: `@dfinity/auth-client`, Internet Identity
- **Agent Integration**: `@dfinity/agent`, `@dfinity/principal`, `@dfinity/candid`

---

## 💻 Getting Started (Local Development)

### Prerequisites

1. Install Node.js (v16+) & npm.
2. Install the DFINITY Canister SDK:
   ```bash
   sh -ci "$(curl -fsSL https://sdk.dfinity.org/install.sh)"
   ```

### 1. Start the Local Internet Computer Replica

```bash
dfx start --background --clean
```

### 2. Deploy Canisters Locally

```bash
dfx deploy
```

This compiles the Motoko canister `token`, generates Candid TypeScript/JavaScript bindings in `src/declarations/`, and builds the frontend asset canister `token_assets`.

### 3. Run the Frontend Development Server

```bash
npm start
```

Open your browser and navigate to **`http://localhost:8080`** (or the webpack port indicated in terminal).

---

## 🕹️ CLI Usage & Canister Methods

You can interact with the token canister directly via `dfx` CLI:

### 1. Check Owner / Account Balance

```bash
# Get your current principal
OWNER_PRINCIPAL=$(dfx identity get-principal)
echo "My Principal: $OWNER_PRINCIPAL"

# Query balance
dfx canister call token balanceOf "(principal \"$OWNER_PRINCIPAL\")"
```

### 2. Claim from Faucet

```bash
dfx canister call token payOut
```

### 3. Transfer Tokens

```bash
# Transfer 5,000 FRLX to a recipient principal
RECIPIENT_ID="<recipient-principal-id>"
dfx canister call token transfer "(principal \"$RECIPIENT_ID\", 5000)"
```

### 4. Query Token Metadata

```bash
# Query token symbol
dfx canister call token getSymbol

# Query token name
dfx canister call token getName

# Query total supply
dfx canister call token getTotalSupply
```

---

## 🌐 Deploying to the Live Internet Computer (Mainnet)

To deploy to the public Internet Computer network:

```bash
# 1. Deploy all canisters to mainnet
dfx deploy --network ic

# 2. Get the frontend canister ID
dfx canister --network ic id token_assets

# 3. Access your live dApp
# URL: https://<canister-id>.raw.ic0.app
```

---

## 📄 License

MIT © [FronLex Protocol](https://internetcomputer.org)