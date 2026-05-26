# morpho-markets

A lightweight CLI to list active [Morpho](https://morpho.org) markets on Base and their key parameters (loan token, collateral token, LLTV), using only public RPC.

A companion to [morpho-risk](https://github.com/alexpetrache-dev/morpho-risk): that one checks a single position's risk, this one gives the overview of available markets.

## Install

```bash
git clone https://github.com/alexpetrache-dev/morpho-markets.git
cd morpho-markets
npm install
```

## Usage

```bash
node index.js
```

## Example output

```
Market: 0xc0e5b2b3...
  Loan token:       0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913
  Collateral token: 0x5c1d2DfA6DA36Fe79B3b623f938fD21205Acfb2b
  LLTV:             94.5%
```

## How it works

It reads `CreateMarket` events from the Morpho Blue contract on Base. Each event already contains the market parameters, so a single scan returns the market id, loan token, collateral token and LLTV.

It scans the most recent ~300,000 blocks in chunks of 10,000 (public RPCs limit log queries to 10k blocks). For the full market history you would need an indexer (out of scope for this lightweight tool).

## License

MIT
