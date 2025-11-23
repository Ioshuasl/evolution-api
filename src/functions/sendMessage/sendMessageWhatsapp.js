import axios from "axios";

/**
 * Envia uma ou várias mensagens para um ou vários números via Evolution API
 *
 * @param {string} url - URL base da API
 * @param {string} instanceName - Nome da instância
 * @param {string} apikey - Chave da API
 * @param {string|string[]} numeros - Número único ou lista de números
 * @param {string|string[]} mensagens - Mensagem única ou lista de mensagens
 * @param {number} delay - Delay entre mensagens em milissegundos
 */
export async function sendMessageWhatsapp(url, instanceName, apikey, numeros, mensagens, delay = 0) {
  
  // Normaliza número(s)
  const listaNumeros = Array.isArray(numeros) ? numeros : [numeros];

  // Normaliza mensagem(ns)
  const listaMensagens = Array.isArray(mensagens) ? mensagens : [mensagens];

  const endpoint = `${url}/message/sendText/${instanceName}`;

  for (const numero of listaNumeros) {

    console.log(`\n📨 Enviando mensagens para: ${numero}`);

    for (let i = 0; i < listaMensagens.length; i++) {
      const message = listaMensagens[i];

      try {
        const response = await axios.post(
          endpoint,
          {
            number: numero,
            text: message,
          },
          {
            headers: {
              "Content-Type": "application/json",
              apikey: apikey,
            },
          }
        );

        console.log(`   ✔️ Mensagem enviada (${i + 1}/${listaMensagens.length}) para ${numero}`);
        console.log(`      ID: ${response.data?.messageId}`);

        if (i < listaMensagens.length - 1 && delay > 0) {
          await new Promise((resolve) => setTimeout(resolve, delay));
        }

      } catch (error) {
        console.error(`   ❌ Erro ao enviar para ${numero}:`, error.response?.data || error.message);
      }
    }
  }
}
