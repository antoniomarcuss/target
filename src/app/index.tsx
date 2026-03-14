import { router } from "expo-router";
import { Button, Text, View } from "react-native";

export default function Index() {
  return (
    <View className="flex items-center gap-4 justify-center min-h-full ">
      <Text className="text-2xl">Hello World!!!!</Text>
      <Button title="Nova meta" onPress={() => router.navigate("/target")} />
      <Button
        title="Transação"
        onPress={() =>
          router.navigate({
            pathname: "/transaction/[id]",
            params: { id: "123" },
          })
        }
      />
      <Button
        title="Progresso"
        onPress={() =>
          router.navigate({
            pathname: "/in-progress/[id]",
            params: { id: "123dd" },
          })
        }
      />
    </View>
  );
}
