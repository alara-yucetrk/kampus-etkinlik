import "dotenv/config";
import app from "./app.js";
import { connectDatabase } from "./config/database.js";

if (!process.env.JWT_SECRET) {
  console.error("Hata: JWT_SECRET ortam değişkeni tanımlı değil!");
  process.exit(1);
}

const PORT = process.env.PORT || 3000;

try {
  await connectDatabase();
  app.listen(PORT, () => {
    console.log(`API: http://localhost:${PORT}`);
  });
} catch (err) {
  console.error(`Bağlanılamadı: ${err.message}`);
  process.exit(1);
}