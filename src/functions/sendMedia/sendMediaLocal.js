import axios from "axios";
import { fileToBase64 } from "../FileToBase64/fileToBase64.js";

/**
 * Envia um arquivo PDF local via Evolution API usando base64
 *
 * @param {string} url - URL base da Evolution API
 * @param {string} instanceName - Nome da instância
 * @param {string} apikey - Chave da API
 * @param {string|string[]} numeros - Número único ou lista de números
 * @param {string} caminhoArquivo - Caminho do PDF local temporário
 * @param {number} delay - Delay opcional entre envios
 */
export async function sendMediaLocal(
  url,
  instanceName,
  apikey,
  numeros,
  caminhoArquivo,
  delay = 0
) {

  // Normaliza lista de números
  const listaNumeros = Array.isArray(numeros) ? numeros : [numeros];

  // Valida arquivo
  if (!caminhoArquivo || typeof caminhoArquivo !== "string") {
    console.error("❌ O parâmetro 'caminhoArquivo' deve ser um caminho válido.");
    return;
  }

  // Lê arquivo e converte para base64
  const arquivoBase64 = await fileToBase64(caminhoArquivo)

  console.log("BASE64 LENGTH:", arquivoBase64?.length);
  console.log("BASE64 START:", arquivoBase64?.slice(0, 50));

  // Endpoint Evolution API
  const endpoint = `${url}/message/sendMedia/${instanceName}`;

  for (const numero of listaNumeros) {
    console.log(`\n📤 Enviando PDF para: ${numero}`);

    try {
      const response = await axios.post(
        endpoint,
        {
          number: numero,
          mediatype: "document",
          mimetype: "application/pdf",
          caption: "",
          media: arquivoBase64,
          fileName: "documento.pdf",
        },
        {
          headers: {
            "Content-Type": "application/json",
            apikey,
          },
        }
      );

      console.log(`   ✔️ PDF enviado para ${numero}`);
      console.log("   🔎 Detalhes:", response.data);

      if (delay > 0) {
        await new Promise((resolve) => setTimeout(resolve, delay));
      }

    } catch (error) {
      console.error(
        `   ❌ Erro ao enviar PDF para ${numero}:`,
        error.response?.data || error.message
      );
    }
  }
}
