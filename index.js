import { createPublicClient, http, parseAbiItem } from "viem";
import { base } from "viem/chains";
const MORPHO = "0xBBBBBbbBBb9cC5e90e3b3Af64bdAF62C37EEFFCb";
const client = createPublicClient({ chain: base, transport: http("https://mainnet.base.org") });
const createMarket = parseAbiItem("event CreateMarket(bytes32 indexed id, (address loanToken, address collateralToken, address oracle, address irm, uint256 lltv) marketParams)");
const latest = await client.getBlockNumber();
const CHUNK = 10000n;
const CHUNKS = 30n;
const markets = [];
for (let i = 0n; i < CHUNKS; i++) {
  const to = latest - (i * CHUNK);
  const from = to - CHUNK + 1n;
  const logs = await client.getLogs({ address: MORPHO, event: createMarket, fromBlock: from, toBlock: to });
  logs.forEach(l => markets.push(l.args));
  console.log("  tramo", Number(i+1n), "de", Number(CHUNKS), "-", logs.length, "markets");
}
console.log("Total markets encontrados:", markets.length);
console.log("");
for (const m of markets) {
  const mp = m.marketParams;
  console.log("Market:", m.id.slice(0, 10) + "...");
  console.log("  Loan token:      ", mp.loanToken);
  console.log("  Collateral token:", mp.collateralToken);
  console.log("  LLTV:            ", (Number(mp.lltv) / 1e18 * 100).toFixed(1) + "%");
  console.log("");
}
