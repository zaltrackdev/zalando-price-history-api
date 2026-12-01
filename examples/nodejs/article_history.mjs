// Price History of Any Article – Node.js example (Node 18+, ES module)
// Usage: ZALTRACK_API_KEY=your-key node article_history.mjs

const headers = { Authorization: `Bearer ${process.env.ZALTRACK_API_KEY}`, "Content-Type": "application/json" };

const params = new URLSearchParams({
  "article_id": "NI112N022-A11",
  "marketplace": "de",
  "days": "90",
});
const response = await fetch(`https://www.zaltrack.dev/api/v1/history?${params}`, { headers });
if (!response.ok) {
  console.error(`HTTP ${response.status}: ${await response.text()}`);
  process.exit(1);
}

console.log(JSON.stringify(await response.json(), null, 2));
