import { router, useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";
import { PageHeader } from "../componentes/PageHeader";
import { Button } from "../componentes/Button";
import { Progress } from "../componentes/Progress";

const details = {
  current: "R$ 580.00",
  target: "R$ 1790.00",
  percentage: 50,
};

export default function InProgress() {
  const params = useLocalSearchParams<{ id: string }>();

  return (
    <View className="flex flex-col justify-between min-h-full  container">
      <PageHeader
        title={"Apple Watch"}
        rightButton={{
          icon: "edit",
          onPress: () => console.log("clicou"),
        }}
      />

      <Progress data={details} />
      <Button title="Nova transação" onPress={() => router.back()} />
    </View>
  );
}
