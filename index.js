import { sendMessageWhatsapp } from "./src/functions/sendMessage/sendMessageWhatsapp.js";
import { fetchInstances } from "./src/functions/Instances/fetchInstances/fetchInstances.js";
import { connectInstance } from "./src/functions/Instances/InstanceConnect/instanceConect.js";
import { sendMedia } from "./src/functions/sendMedia/sendMediaWhatsapp.js";
import { sendMediaLocal } from "./src/functions/sendMedia/sendMediaLocal.js";
import { createInstance } from "./src/functions/Instances/createInstance/createInstance.js";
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
  3000 // 2 segundos entre cada mensagem
);
*/

//await fetchInstances(process.env.EVOLUTION_API_URL, process.env.EVOLUTION_API_KEY);

//await connectInstance(process.env.EVOLUTION_API_URL, process.env.EVOLUTION_INSTANCE_NAME, process.env.EVOLUTION_API_KEY);

/*
await sendMedia(
  process.env.EVOLUTION_API_URL,
  process.env.EVOLUTION_INSTANCE_NAME,
  process.env.EVOLUTION_API_KEY,
  ["5562984883324"],
  {
    mediatype: "image",
    mimetype: "image/jpeg",
    caption: "Foto de teste!",
    media: "https://ioshuauploadtestes.s3.sa-east-1.amazonaws.com/promotora-perfil/4/1763384532988-WhatsApp_Image_2025-11-17_at_01.53.13.jpeg",
    fileName: "foto1.jpg"
  }
);
*/

/*
await sendMediaLocal(
  process.env.EVOLUTION_API_URL,
  process.env.EVOLUTION_INSTANCE_NAME,
  process.env.EVOLUTION_API_KEY,
  "5562984883324",
  "./assets/teste.pdf"
);
*/

await createInstance(
  process.env.EVOLUTION_API_URL,
  process.env.EVOLUTION_API_KEY,
  "baileys01",
  "tokenteste123",
  {
    qrcode: true,
    rejectCall: true,
    msgCall: "No momento não posso atender",
    alwaysOnline: true,
    webhook: {
      url: "https://meusistema.com/webhooks/evolution",
      byEvents: true,
      base64: false,
      headers: { authorization: "meu-token" },
      events: ["APPLICATION_STARTUP", "MESSAGE_RECEIVED"]
    }
  }
);

