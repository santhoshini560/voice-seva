import express from "express";
import cors from "cors";
import crypto from "node:crypto";

const app = express();
const PORT = Number(process.env.PORT || 5000);
const allowedOrigin = process.env.FRONTEND_ORIGIN || "http://localhost:3000";

app.use(cors({ origin: allowedOrigin }));
app.use(express.json());

const bills = {
  "123456789": {
    consumerNumber: "123456789",
    provider: "Andhra Pradesh Southern Power Distribution Company",
    billingMonth: "November 2026",
    dueDate: "10 December 2026",
    amount: 850,
    status: "Unpaid"
  },
  "987654321": {
    consumerNumber: "987654321",
    provider: "Andhra Pradesh Eastern Power Distribution Company",
    billingMonth: "November 2026",
    dueDate: "15 December 2026",
    amount: 1240,
    status: "Unpaid"
  },
  "246801357": {
    consumerNumber: "246801357",
    provider: "Demo Rural Electricity Service",
    billingMonth: "November 2026",
    dueDate: "18 December 2026",
    amount: 560,
    status: "Unpaid"
  }
};

const transactions = new Map();

app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    app: "Voice Seva",
    mode: "demo",
    message: "Voice Seva API is running"
  });
});

app.get("/api/sample-bills", (_req, res) => {
  res.json({
    examples: Object.values(bills).map((bill) => ({
      consumerNumber: bill.consumerNumber,
      amount: bill.amount,
      provider: bill.provider
    }))
  });
});

app.get("/api/bills/:consumerNumber", (req, res) => {
  const consumerNumber = String(req.params.consumerNumber || "").replace(/\D/g, "");
  if (!/^\d{9}$/.test(consumerNumber)) {
    return res.status(400).json({ error: "Consumer number must contain exactly 9 digits." });
  }

  const bill = bills[consumerNumber];
  if (!bill) {
    return res.status(404).json({
      error: "No demo bill was found for that consumer number.",
      hint: "Try 123456789, 987654321 or 246801357."
    });
  }

  return res.json({ bill });
});

app.post("/api/payments", (req, res) => {
  const consumerNumber = String(req.body?.consumerNumber || "").replace(/\D/g, "");
  const confirmed = req.body?.confirmed === true;

  if (!confirmed) {
    return res.status(400).json({ error: "Payment requires explicit user confirmation." });
  }

  const bill = bills[consumerNumber];
  if (!bill) {
    return res.status(404).json({ error: "Bill not found. Fetch a valid demo bill first." });
  }

  const transaction = {
    reference: `VS${crypto.randomBytes(4).toString("hex").toUpperCase()}`,
    consumerNumber,
    amount: bill.amount,
    status: "SUCCESS",
    createdAt: new Date().toISOString(),
    note: "Simulated payment only. No money was transferred."
  };

  transactions.set(transaction.reference, transaction);
  return res.status(201).json({ transaction });
});

app.get("/api/transactions/:reference", (req, res) => {
  const transaction = transactions.get(req.params.reference);
  if (!transaction) {
    return res.status(404).json({ error: "Transaction not found." });
  }
  return res.json({ transaction });
});

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: "Unexpected server error." });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Voice Seva API listening on port ${PORT}`);
});
