import { router, useLocalSearchParams } from "expo-router";
import React from "react";
import { Button, Text, View } from "react-native";

const Transaction = () => {
  const params = useLocalSearchParams<{ id: string }>();
  return (
    <View className="flex items-center justify-center min-h-full ">
      <Text>ID {params.id}</Text>
      <Button title="Voltar" onPress={() => router.back()} />
    </View>
  );
};

export default Transaction;
