import { mkdirSync, writeFileSync } from "node:fs";
const line = "BTC next Friday (Dec 18): $46,850. Fear & Greed 7 after a 25% slide; bounces fail under $48,700-$50,000 and thin holiday bids let sellers walk it lower.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
