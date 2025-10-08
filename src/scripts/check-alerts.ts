import fetch from "node-fetch";

async function checkAlerts() {
  const res = await fetch("https://api.worldchain.io/latest-prices");
  const prices = await res.json(); // deberías usar DexScreener como en top-tokens

  for (const alert of mockAlerts) {
    const tokenPrice = prices[alert.token];
    if (!tokenPrice) continue;

    if (
      (alert.condition === "above" && tokenPrice > alert.price) ||
      (alert.condition === "below" && tokenPrice < alert.price)
    ) {
      await fetch("https://tu-app.vercel.app/api/notify", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          wallets: [alert.address],
          title: "🔔 Alerta de Harbinger",
          message: `${alert.token} alcanzó $${tokenPrice.toFixed(3)}.`,
          path: `/token/${alert.token}`,
        }),
      });
    }
  }
}

const mockAlerts = [
  { token: "wld", price: 2, condition: "above", address: "0x..." },
  { token: "usdc", price: 1.05, condition: "above", address: "0x..." },
];

checkAlerts();

