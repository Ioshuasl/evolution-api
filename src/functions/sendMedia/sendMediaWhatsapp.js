import axios from "axios";

/**
 * Envia mídia (imagem, vídeo, áudio, documento, sticker, etc.) via Evolution API
 *
 * @param {string} url - URL base da API (ex: https://meudominio.com)
 * @param {string} instanceName - Nome da instância
 * @param {string} apikey - Chave da API
 * @param {string|string[]} numeros - Um número ou uma lista de números
 * @param {object} midia - Objeto contendo os dados da mídia
 * @param {number} delay - Delay opcional entre envios
 */
export async function sendMedia(
  url,
  instanceName,
  apikey,
  numeros,
  midia,
  delay = 0
) {
  // Normaliza número(s)
  const listaNumeros = Array.isArray(numeros) ? numeros : [numeros];

  // Validação simples
  if (!midia || typeof midia !== "object") {
    console.error("❌ O parâmetro 'midia' deve ser um objeto válido!");
    return;
  }

  // Endpoint Evolution API
  const endpoint = `${url}/message/sendMedia/${instanceName}`;

  for (const numero of listaNumeros) {
    console.log(`\n📤 Enviando mídia para: ${numero}`);

    try {
      const response = await axios.post(
        endpoint,
        {
          number: numero,
          mediatype: midia.mediatype,      // image, video, audio, document...
          mimetype: midia.mimetype,        // image/jpeg, video/mp4...
          caption: midia.caption || "",
          media: midia.media,              // URL ou base64
          fileName: midia.fileName || null,
          delay: delay,
          linkPreview: midia.linkPreview ?? false,
        },
        {
          headers: {
            "Content-Type": "application/json",
            apikey: apikey,
          },
        }
      );

      console.log("   ✔️ Mídia enviada com sucesso!");
      console.log("   🔎 Detalhes:", response.data);

      // Delay entre números
      if (delay > 0) {
        await new Promise((resolve) => setTimeout(resolve, delay));
      }
    } catch (error) {
      console.error(
        `   ❌ Erro ao enviar mídia para ${numero}:`,
        error.response?.data.response.message
      );
    }
  }
}
