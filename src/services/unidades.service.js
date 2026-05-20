import API_URL from "../api/api";

export async function listarUnidades() {

  const response = await fetch(
    `${API_URL}/unidades`
  );

  return response.json();
}