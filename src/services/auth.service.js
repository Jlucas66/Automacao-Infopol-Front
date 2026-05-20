import API_URL from "../api/api";

export async function login(cpf, senha) {

  const response = await fetch(
    `${API_URL}/login`,
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        cpf,
        senha
      })
    }
  );

  return response.json();
}