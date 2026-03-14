import { router, useLocalSearchParams } from "expo-router";
import { Button, Text, View } from "react-native";

export default function InProgress() {
  const params = useLocalSearchParams<{ id: string }>();

  return (
    <View className="flex justify-center items-center min-h-full">
      <Text>ID : {params.id}</Text>

      <Button title="Voltar" onPress={() => router.back()} />
    </View>
  );
}
