import { sendMessageWhatsapp } from "./src/functions/sendMessageWhatsapp.js";
import dotenv from "dotenv";


dotenv.config();

await sendMessageWhatsapp(
  process.env.EVOLUTION_API_URL,
  process.env.EVOLUTION_INSTANCE_NAME,
  process.env.EVOLUTION_API_KEY,
  "5562982660580",
  [
    "Olá, tudo bem?",
    "Esta é uma mensagem de teste via Evolution API 🚀",
    "Enviada automaticamente usando Axios e delay de 2s ⏱️"
  ],
  2000 // 2 segundos entre cada mensagem
);