import axios from "axios";

/**
 * Busca todas as instâncias disponíveis na Evolution API
 * 
 * @param {string} url - URL base do servidor (ex: https://{server-url})
 * @param {string} apikey - Chave da API
 * @returns {Promise<any>} - Retorna os dados das instâncias ou null em caso de erro
 */
export async function fetchInstances(url, apikey) {
  // Validação inicial
  if (!url || typeof url !== "string" || !url.startsWith("http")) {
    console.error("❌ URL inválida. Certifique-se de definir a variável de ambiente EVOLUTION_SERVER_URL corretamente.");
    return null;
  }

  if (!apikey || typeof apikey !== "string") {
    console.error("❌ API Key inválida. Certifique-se de definir a variável de ambiente EVOLUTION_API_KEY corretamente.");
    return null;
  }

  // Monta o endpoint completo
  const endpoint = `${url}/instance/fetchInstances/`;

  try {
    const response = await axios.get(endpoint, {
      headers: {
        apikey: apikey,
        "Content-Type": "application/json",
      },
    });

    console.log("✅ Instâncias obtidas com sucesso:");
    console.log(response.data);
    return response.data;

  } catch (error) {
    console.error("❌ Erro ao buscar instâncias:", error.response?.data || error.message);
    return null;
  }
}
