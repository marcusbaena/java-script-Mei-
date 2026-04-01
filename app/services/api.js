const API_URL = "http://192.168.15.17:8080"; // seu IP

export async function getFluxoCaixa() {
  const response = await fetch(
    `${API_URL}/relatorios/fluxo-caixa?inicio=2024-01-01&fim=2026-03-18`
  );

  const data = await response.json();
  return data;
}