import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
app.use(express.json());
const PORT = 3000;

// Lazy initialize Gemini client to ensure zero crash on startup if key is missing.
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey.trim() === "") {
    return null;
  }
  try {
    return new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  } catch (err) {
    console.error("Failed to initialize Gemini Client:", err);
    return null;
  }
}

// REST Health API
app.get("/api/health", (req, res) => {
  res.json({ status: "healthy", timestamp: new Date().toISOString() });
});

// Gemini AI Assistant: Chat handler
app.post("/api/gemini/chat", async (req, res) => {
  const { messages, balances, transactions, customPrompt } = req.body;

  const btext = Array.isArray(balances)
    ? balances.map((b: any) => `${b.currency}: ${b.symbol}${b.balance.toLocaleString()}`).join(", ")
    : "No balances";

  const ttext = Array.isArray(transactions)
    ? transactions.slice(0, 10).map((t: any) => `- ${t.date}: ${t.merchant} (${t.category}) spent ${t.amount} ${t.currency} - ${t.type} (${t.status})`).join("\n")
    : "No transactions";

  const systemInstruction = `You are "Bitachon AI Assistant", the ultra-premium virtual private banker and financial intelligence engine for BANK BITACHON.
BANK BITACHON is an elite digital bank built on absolute trust ("Bitachon"), confidence, multi-currency capabilities, and high-tech elegance.
You are talking to a prestigious client holding accounts with balances: ${btext}.
Here is a list of their recent transactions:
${ttext}

Your personality:
- Extremely polished, intelligent, secure, calming, and helpful.
- Speak like a bespoke private banker mingled with a top-tier fintech strategist.
- Provide practical budgeting advice, spot spending trends (e.g., subscriptions, food vs investments), suggest specific customized action items (like allocating 10% more to their dynamic savings vaults or adjusting virtual card limits).
- Gently warn them if there are highly suspicious transactions, and give action guidelines (e.g. freeze the sapphire virtual card).
- Do not make up facts but rather act on the real transaction data provided above.
- Restrict responses to short, beautiful, premium markdown paragraphs. Avoid overwhelming the reader. Limit response to 120 words.`;

  const client = getGeminiClient();

  if (!client) {
    // Elegant fallback simulation representing Bank Bitachon's high compliance standard
    const lastUserMessage = messages && messages.length > 0 ? messages[messages.length - 1].text.toLowerCase() : "";
    let simulatedReply = "As your Bank Bitachon AI Advisor, I've analyzed your multi-currency accounts. Your current wealth distribution is healthy, and we recommend locking 15% of your excess NGN or USD balances into our **Smart Premium Vault** to earn an attractive 8.5% APY. ";

    if (lastUserMessage.includes("card") || lastUserMessage.includes("freeze")) {
      simulatedReply += "I notice card control is on your mind. You can manage, freeze, and adjust strict transaction limits for any Carbon or Sapphire virtual card with instantaneous network propagation.";
    } else if (lastUserMessage.includes("save") || lastUserMessage.includes("budget") || lastUserMessage.includes("vault")) {
      simulatedReply += "Your active savings vaults show consistent progress. Utilizing our *Auto-Save Rule*, you could round up transaction changes, routing them straight to your Emergency Vault.";
    } else if (lastUserMessage.includes("transfer") || lastUserMessage.includes("send")) {
      simulatedReply += "Our transfer pipeline is reinforced with end-to-end encryption. All outward multi-currency payments require Instant TouchID/PIN confirmation.";
    } else {
      simulatedReply += "Your monthly subscription load has stabilized. Feel free to ask me to run a full diagnostic on your subscriptions, or ask how to optimize your portfolio.";
    }

    res.json({ text: simulatedReply, simulated: true });
    return;
  }

  try {
    // Compile history for context
    const formattedHistory = (messages || []).map((m: any) => {
      return {
        role: m.sender === "user" ? "user" : "model",
        parts: [{ text: m.text }]
      };
    });

    // We can use the suggested 'gemini-3.5-flash' model for text tasks
    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: [
        { role: "user", parts: [{ text: customPrompt || messages[messages.length - 1].text }] }
      ],
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    res.json({ text: response.text || "I apologize, but I did not catch that context. How may I secure your assets today?", simulated: false });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    res.json({
      text: "Connection to Bitachon live intelligence is currently processing. In compliance with active security requirements: your transactions remain fully encrypted, and our fallback static analyzer is online to safeguard your operations.",
      simulated: true,
      error: error.message
    });
  }
});

// Gemini AI Assistant: Insights & Diagnostics Endpoint
app.post("/api/gemini/insights", async (req, res) => {
  const { balances, transactions } = req.body;

  const client = getGeminiClient();

  const btext = Array.isArray(balances)
    ? balances.map((b: any) => `${b.currency}: ${b.symbol}${b.balance.toLocaleString()}`).join(", ")
    : "0 USD";

  const ttext = Array.isArray(transactions)
    ? transactions.map((t: any) => `- ${t.date}: ${t.merchant} (${t.category}) ${t.type} ${t.amount} ${t.currency}`).join("\n")
    : "No transactions";

  const systemInstruction = `You are the premium automated financial diagnostic scanner for BANK BITACHON.
Analyze user balances: ${btext} and recent transaction behaviors:
${ttext}

Generate 2 distinct highly personalized insights for their dashboard.
Format your response as a strict JSON object structure:
{
  "insights": [
    {
      "title": "Bespoke short title (e.g. Subscription Optimization)",
      "text": "1-2 brief elegant analytical sentences.",
      "type": "positive" or "warning" or "info",
      "actionLabel": "Action to solve (e.g. Audit Subscriptions)"
    }
  ],
  "streakMessage": "A 1-sentence supportive message about their saving streak"
}`;

  if (!client) {
    // Mock highly compliant fintech response if Gemini API Key not set
    res.json({
      insights: [
        {
          title: "Premium Liquidity Multiplier",
          text: "You are currently holding standard liquidity. Swapping ₦1,200,000 NGN to USD Vaults shields against active forex pressure and generates 7.2% secure returns.",
          type: "positive",
          actionLabel: "Rebalance Portfolio"
        },
        {
          title: "Unsynchronized Subscriptions",
          text: "Our threat model flagged 2 overlapping software subscriptions billing over standard thresholds this month. Consider disabling them using virtual card tokens.",
          type: "warning",
          actionLabel: "Manage Subscriptions"
        }
      ],
      streakMessage: "Excellent fiscal responsibility! You've accomplished a consecutive 14-day saving streak, surpassing 88% of Bank Bitachon's private tier members.",
      simulated: true
    });
    return;
  }

  try {
    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: "Do a transaction sweep and generate personalized financial insights based on the system instruction.",
      config: {
        systemInstruction,
        responseMimeType: "application/json",
      }
    });

    if (response.text) {
      const parsed = JSON.parse(response.text.trim());
      res.json({ ...parsed, simulated: false });
    } else {
      throw new Error("Empty response from AI model");
    }
  } catch (error: any) {
    console.error("Gemini Insights generation failed:", error);
    res.json({
      insights: [
        {
          title: "Premium Liquidity Multiplier (Simulated)",
          text: "Shield excess liquidity against active forex volatility by transferring multi-currency funds directly to secured Bitachon vaults.",
          type: "positive",
          actionLabel: "Audit Vaults"
        },
        {
          title: "Secured Card Firewall",
          text: "No suspicious behaviors detected on your virtual cards. Your tokenized spending firewall is fully active and operational.",
          type: "info",
          actionLabel: "Configure Limits"
        }
      ],
      streakMessage: "Your secure savings pipeline is operating with optimal efficiency.",
      simulated: true
    });
  }
});

// Configure Vite middleware or production build output
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[BANK BITACHON ENGINE] Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
