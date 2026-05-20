import API_URL from "../api/api";

export async function executarAutomacao(
  cpf,
  unidade_id
) {

  const response = await fetch(

    `${API_URL}/executar?cpf=${cpf}&unidade_id=${unidade_id}`,

    {
      method: "POST"
    }
  );

  return response.json();
}