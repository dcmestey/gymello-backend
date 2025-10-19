import express from "express";
import cors from "cors";
import Stripe from "stripe";

const app = express();
app.use(cors());
app.use(express.json());

// 🟢 Używamy bezpiecznego klucza z Environment Variable
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// ✅ Endpoint do tworzenia sesji płatności
app.post("/create-checkout-session", async (req, res) => {
  try {
    const { priceId } = req.body;
    if (!priceId) return res.status(400).json({ error: "Brak priceId" });

    const session = await stripe.checkout.sessions.create({
      line_items: [{ price: priceId, quantity: 1 }],
      mode: "payment",
      success_url: "https://twoja-domena.pl/success.html",
      cancel_url: "https://twoja-domena.pl/cancel.html",
    });

    res.json({ id: session.id });
  } catch (err) {
    console.error("Stripe error:", err);
    res.status(500).json({ error: "Błąd przy tworzeniu sesji płatności" });
  }
});

// 🔵 Start serwera (Render automatycznie ustawia PORT)
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`✅ Server działa na porcie ${PORT}`));
