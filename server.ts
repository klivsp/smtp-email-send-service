import "dotenv/config";
import app from "./app";

const PORT = process.env.PORT ?? 5000;

app.listen(PORT, () => {
  console.log(`[Server] Running on http://localhost:${PORT}`);
  console.log(`[Server] Endpoint: POST /api/email/send-pdf`);
});
