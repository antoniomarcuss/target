import { router } from "expo-router";
import { Text, View } from "react-native";
import { Button } from "./componentes/Button";
import { PageHeader } from "./componentes/PageHeader";
import { Input } from "./componentes/Input";
import { InputCurrency } from "./componentes/InputCurrency";

export default function Target() {
  return (
    <View className="container flex justify-between min-h-full ">
      <View className="">
        <PageHeader
          title="Meta"
          subtitle="Economize para alcançar sua meta financeira."
        />
        <View className="mt-8">
          <Input
            label="Nome da meta"
            placeholder="Ex: Viagem para praia, Apple Watch"
          />

          <InputCurrency label="Valor alvo" value={243375.75} />

          <Button title="Salvar" onPress={() => router.back()} />
        </View>
      </View>
    </View>
  );
}
