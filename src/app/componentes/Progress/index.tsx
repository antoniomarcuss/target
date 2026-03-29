import { Text, View } from "react-native";

type SalvedValue = {
  current: string;
  target: string;
  percentage: number;
};

type Props = {
  data: SalvedValue;
};

export function Progress({ data }: Props) {
  return (
    <View>
      <Text className="label">Valor guardado</Text>
      <View className="flex flex-row w-full justify-between items-center">
        <Text className="flex flex-row gap-3 font-medium text-2xl">
          {data.current}
          <Text className="label font-regular text-base"> de </Text>
          <Text className="label font-regular text-base">R$ {data.target}</Text>
        </Text>
        <Text className=" font-bold text-base text-blue-500 ml-2">
          {data.percentage.toFixed(0)}%
        </Text>
      </View>
      <View className="mt-4 w-full h-1.5 rounded-md bg-gray-300 overflow-hidden">
        <View 
          className="h-full bg-blue-500" 
          style={{ width: `${data.percentage}%` }}
        />
      </View>
    </View>
  );
}
