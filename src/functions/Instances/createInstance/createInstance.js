import axios from "axios";

/**
 * Cria uma nova instância na Evolution API
 *
 * @param {string} url - URL base da Evolution API
 * @param {string} apikey - Chave da API
 * @param {string} instanceName - Nome da instância
 * @param {string} token - Token único da instância
 * @param {object} options - Configurações adicionais opcionais
 * @returns {Promise<any>} - Retorna os dados da instância criada
 */
export async function createInstance(url, apikey, instanceName, token, options = {}) {

  // validações básicas
  if (!url || typeof url !== "string") {
    console.error("❌ URL inválida.");
    return null;
  }

  if (!apikey) {
    console.error("❌ APIKEY inválida.");
    return null;
  }

  if (!instanceName || typeof instanceName !== "string") {
    console.error("❌ Nome da instância inválido.");
    return null;
  }

  if (!token || typeof token !== "string") {
    console.error("❌ Token inválido.");
    return null;
  }

  const endpoint = `${url}/instance/create`;

  // corpo padrão mínimo para criar a instância
  const payload = {
    instanceName,
    token,
    qrcode: true,
    integration: "WHATSAPP-BAILEYS",
    rejectCall: false,
    groupsIgnore: false,
    alwaysOnline: true,
    readMessages: true,
    readStatus: true,
    syncFullHistory: false,
    ...options   // merge com opções extras fornecidas pelo usuário
  };

  try {
    console.log(`📦 Criando instância "${instanceName}"...`);

    const response = await axios.post(endpoint, payload, {
      headers: {
        apikey,
        "Content-Type": "application/json"
      }
    });

    console.log("✅ Instância criada com sucesso!");
    console.log(response.data);

    return response.data;

  } catch (error) {
    console.error("❌ Erro ao criar instância:", error.response?.data || error.message);
    return null;
  }
}
