import axios from "axios";

/**
 * Conecta a uma instância específica da Evolution API
 * 
 * @param {string} serverUrl - URL base do servidor (ex: https://{server-url})
 * @param {string} instanceName - Nome ou ID da instância
 * @param {string} apikey - Chave da API
 * @returns {Promise<any>} - Retorna os dados da conexão ou null em caso de erro
 */
export async function connectInstance(serverUrl, instanceName, apikey) {
  // Validação de parâmetros
  if (!serverUrl || typeof serverUrl !== "string" || !serverUrl.startsWith("http")) {
    console.error("❌ URL inválida. Verifique EVOLUTION_SERVER_URL.");
    return null;
  }

  if (!instanceName || typeof instanceName !== "string") {
    console.error("❌ Nome da instância inválido. Verifique EVOLUTION_INSTANCE_NAME.");
    return null;
  }

  if (!apikey || typeof apikey !== "string") {
    console.error("❌ API Key inválida. Verifique EVOLUTION_API_KEY.");
    return null;
  }

  const endpoint = `${serverUrl}/instance/connect/${instanceName}`;

  try {
    const response = await axios.get(endpoint, {
      headers: {
        apikey: apikey,
        "Content-Type": "application/json",
      },
    });

    console.log("✅ Conexão com instância bem-sucedida:");
    console.log(response.data);
    return response.data;

  } catch (error) {
    console.error("❌ Erro ao conectar à instância:", error.response?.data || error.message);
    return null;
  }
}
