export type MvpRecord = { id: string; name: string; primary: string; region: string; status: string; amount: string; hash: string; fields: readonly string[] };
export type ProjectConfig = typeof project;
export const project = {
  logo: { mark: "OF", symbol: "route", label: "Orbit corridor mark" },
  title: "OrbitPadala FXMesh",
  product: "OrbitPadala FXMesh",
  subtitle: "A Stellar remittance corridor engine for OFWs using USDC liquidity, PHPC payout planning, corridor quotes, and Soroban settlement receipts.",
  impact: "OFWs can compare routes, lock a transparent fee, and send money to family wallets or cash-out partners with on-chain settlement receipts.",
  problem: "High remittance fees, opaque FX spreads, and delayed settlement reduce household income for families depending on OFW support.",
  accent: "#1d4ed8",
  asset: "USDC corridor liquidity, PHPC payout representation, and XLM fees through Stellar testnet",
  rail: "x402 paid FX quote API plus Soroban corridor settlement",
  contract: "RemittancePoolManager",
  users: ["OFW sender", "Family recipient", "Liquidity partner", "Compliance reviewer"],
  metrics: [
    { value: "<1%", label: "target transparent corridor fee" },
    { value: "5 sec", label: "quote-to-contract receipt target" },
    { value: "24/7", label: "family wallet claim availability" }
  ],
  features: [
    "Corridor quote engine with explicit fee and FX spread",
    "Soroban remittance lock with sender, recipient, and payout route hashes",
    "Recipient SMS claim code and wallet payout status",
    "Compliance velocity guard for AML review",
    "Agentic paid quote endpoint for payroll and remittance agents"
  ],
  workflow: [
    { title: "Request quote", body: "Sender selects origin, destination, asset, and payout route before receiving a signed corridor quote." },
    { title: "Lock remittance", body: "Funds and quote terms are recorded in Soroban with expiry and compliance status." },
    { title: "Notify family", body: "Recipient receives claim instructions and can choose wallet receipt or partner cash-out." },
    { title: "Settle payout", body: "The contract marks the remittance settled and emits a receipt for the sender, recipient, and partner." }
  ],
  records: [
    { id: "OFX-SG-2048", name: "Jon Reyes", primary: "Singapore to Cebu", region: "Cebu", status: "Quoted", amount: "USDC 420", hash: "030f4b9c2a7e1d6a0b3c8d9e2f5a1b7c0d3e4f6a8b9c1d2e3f4a5b6c7d8e9", fields: ["Jon Reyes", "Singapore to Cebu", "Cebu", "USDC 420"] },
    { id: "OFX-UAE-1180", name: "Liza Cruz", primary: "UAE to Iloilo", region: "Iloilo", status: "Settled", amount: "USDC 250", hash: "031f4b9c2a7e1d6a0b3c8d9e2f5a1b7c0d3e4f6a8b9c1d2e3f4a5b6c7d8e9", fields: ["Liza Cruz", "UAE to Iloilo", "Iloilo", "USDC 250"] },
    { id: "OFX-CAN-7712", name: "Marco Lee", primary: "Canada to Pampanga", region: "Pampanga", status: "AML review", amount: "USDC 900", hash: "032f4b9c2a7e1d6a0b3c8d9e2f5a1b7c0d3e4f6a8b9c1d2e3f4a5b6c7d8e9", fields: ["Marco Lee", "Canada to Pampanga", "Pampanga", "USDC 900"] }
  ],
  action: { submit: "Lock corridor quote", field1: "Origin country", field2: "Recipient wallet or phone", field3: "Amount USDC", success: "Remittance quote locked with expiry, route hash, and settlement receipt preview." },
  standards: ["SEP-0031 cross-border payment alignment", "SEP-0012 KYC data exchange reference", "SEP-0041 USDC/PHPC SAC token interface", "x402 exact payment requirement for premium quote API", "CAP-0058 role initialization"],
  zk: "A future ZK range proof can show a remittance is below a compliance threshold without exposing exact household transfer amounts publicly.",
  agentic: true
} as const;
