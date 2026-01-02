import express from "express";
import yahooFinance from "yahoo-finance2";
import cors from "cors";

const app = express();
app.use(cors());

app.get("/market", async (req, res) => {
  try {
    const nifty = await yahooFinance.quote("^NSEI");

    res.json({
      mode: "live",
      index: {
        name: "NIFTY 50",
        price: nifty.regularMarketPrice,
        changePercent: nifty.regularMarketChangePercent
      },
      timestamp: new Date()
    });
  } catch (err) {
    res.json({
      mode: "demo",
      index: {
        name: "NIFTY 50",
        price: 22150,
        changePercent: 0.6
      },
      message: "Simulated market data",
      timestamp: new Date()
    });
  }
});

app.listen(3000, () => {
  console.log("Backend running on port 3000");
});
