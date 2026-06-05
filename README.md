# OrbitPadala FXMesh

A Stellar remittance corridor engine for OFWs using USDC liquidity, PHPC payout planning, corridor quotes, and Soroban settlement receipts.

## Problem

OFW families lose money to high fees, opaque FX spreads, and delayed remittance settlement. Senders need transparent quotes and recipients need fast wallet or cash-out settlement.

## How It Works

The app produces corridor quotes with explicit fee, FX spread, and expiry. The Soroban contract locks remittance terms, stores route and quote hashes, supports compliance review, and records settlement receipts.

## How It Uses Stellar

- Soroban contract: `contracts/RemittancePoolManager`
- Stellar testnet RPC: `https://soroban-testnet.stellar.org`
- Asset plan: USDC corridor liquidity with PHPC payout representation
- Contract functions: `lock_remittance`, `settle_payout`, `flag_compliance`, `get_remittance`
- Standards: SEP-0031, SEP-0012, SEP-0041, x402, CAP-0058

## Track

Track 1 Remittance & Cross-Border

## Tech Stack

- Framework: Next.js App Router
- Language: TypeScript, Rust
- Stellar SDK: `@stellar/stellar-sdk`
- Contract SDK: `soroban-sdk`
- Network: Stellar testnet

## Setup & Run

```powershell
npm install
npm run dev
```

## Build

```powershell
npm run build
```

## Contract Test

```powershell
cd contracts/RemittancePoolManager
cargo test
```

## Transaction Smoke Test

```powershell
npm run test:tx
```

The smoke test creates two Stellar testnet accounts, funds them through Friendbot, sends `1 XLM`, and writes `TRANSACTION_TEST_RESULT.json`.

## Network Details

- Network: testnet
- RPC URL: `https://soroban-testnet.stellar.org`
- Horizon URL: `https://horizon-testnet.stellar.org`
- Contract ID: not deployed yet; source included
- Asset issuers: USDC and PHPC corridor assets are modeled for SAC-based settlement

## Team

- iwanqnalangtalagabatakonagcode — @iwanqnalangtalagabatakonagcode

## License

MIT
