import { useLocalSearchParams } from "expo-router";
import { View } from "react-native";
import { PageHeader } from "../componentes/PageHeader";
import { InputCurrency } from "../componentes/InputCurrency";
import { Input } from "../componentes/Input";
import { Button } from "../componentes/Button";
import { TransactionType } from "../componentes/TransactionType";
import { useState } from "react";
import { TransactionTypes } from "../../utils/TransactionTypes";

export default function Transaction() {
  const params = useLocalSearchParams<{ id: string }>();
  const [type, setType] = useState(TransactionTypes.Input);
  return (
    <View className="flex-1 container">
      <PageHeader
        subtitle="A cada valor guardado você fica mais próximo da sua meta. Se esforce para guardar e evitar retirar."
        title="Nova Transação"
      />

      <TransactionType selected={type} onchange={setType} />
      <View className="flex my-10">
        <InputCurrency label="Valor (R$)" value={0} />

        <Input
          label="Motivo (opcional)"
          value="Ex: Investir em CDB de 110% no banco XPTO"
        />

        <Button title="Salvar" />
      </View>
    </View>
  );
}
