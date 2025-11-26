// server.js
import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
const PORT = 3001;

app.use(cors());

app.get("/search", async (req, res) => {
  const q = req.query.q;
  const [lat, lon] = req.query.coords.split(",");
  const viewbox = `${lon-0.05},${lat+0.05},${lon+0.05},${lat-0.05}`; // bounding box

  const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(q)}&viewbox=${viewbox}&bounded=1&limit=15`;

  try {
    const response = await fetch(url, {
      headers: { 'Accept-Language': 'es' }
    });
    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => console.log(`Proxy server running on http://localhost:${PORT}`));
