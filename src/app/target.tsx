import { router } from "expo-router";
import React from "react";
import { Button, Text, View } from "react-native";

const Target = () => {
  return (
    <View className="flex items-center justify-center min-h-full ">
      <Text>Target</Text>
      <Button title="Voltar" onPress={() => router.back()} />
    </View>
  );
};

export default Target;
