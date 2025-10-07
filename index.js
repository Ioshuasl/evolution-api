import { sendMessageWhatsapp } from "./src/functions/sendMessage/sendMessageWhatsapp.js";
import { fetchInstances } from "./src/functions/Instances/fetchInstances/fetchInstances.js";
import { connectInstance } from "./src/functions/Instances/InstanceConnect/instanceConect.js";
import dotenv from "dotenv";

dotenv.config();

/*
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
*/

/*await fetchInstances(process.env.EVOLUTION_API_URL, process.env.EVOLUTION_API_KEY);*/

await connectInstance(process.env.EVOLUTION_API_URL, process.env.EVOLUTION_INSTANCE_NAME, process.env.EVOLUTION_API_KEY);