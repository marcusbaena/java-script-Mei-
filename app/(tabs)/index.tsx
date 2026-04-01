import { useEffect, useState } from "react";
import { Button, Text, View } from "react-native";
async function getFluxoCaixa() {
  const response = await fetch(
    "http://localhost:8080/relatorios/fluxo-caixa?inicio=2024-01-01&fim=2024-12-31"
  );
  return response.json();
}

type FluxoCaixa = {
  totalRecebido: number;
  totalPago: number;
  saldo: number;
};

export default function Home() {
  const [fluxo, setFluxo] = useState<FluxoCaixa | null>(null);
  const [loading, setLoading] = useState(true);

  async function carregarFluxo() {
    try {
      setLoading(true);

      const data = await getFluxoCaixa();
      console.log("DADOS NO APP:", data);

      setFluxo(data);
    } catch (error) {
      console.log("ERRO AO CARREGAR:", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    carregarFluxo();
  }, []);

  return (
    <View style={{ marginTop: 50, padding: 20 }}>
      <Text style={{ fontSize: 20, fontWeight: "bold" }}>
        Fluxo de Caixa
      </Text>

      {loading ? (
        <Text>Carregando...</Text>
      ) : fluxo ? (
        <>
          <Text>Total Recebido: {fluxo.totalRecebido}</Text>
          <Text>Total Pago: {fluxo.totalPago}</Text>
          <Text>Saldo: {fluxo.saldo}</Text>
        </>
      ) : (
        <Text>Erro ao carregar dados</Text>
      )}

      <Button title="Atualizar" onPress={carregarFluxo} />
    </View>
  );
}