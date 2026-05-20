import API_URL from "../api/api";

export async function buscarUsuario(cpf) {

    const response = await fetch(
        `${API_URL}/usuarios/${cpf}`
    );

    return response.json();
}