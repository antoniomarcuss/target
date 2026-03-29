import { LinearGradient } from "expo-linear-gradient";
import { colors } from "../../../theme/colors";
import { Text, View } from "react-native";
import { Separator } from "../Separator";
import { Summary, SummaryProps } from "../Summary";

export type HomeHeaderProps = {
  total: string;
  input: SummaryProps;
  output: SummaryProps;
};

type Props = {
  data: HomeHeaderProps;
};

export function HomeHeader({ data }: Props) {
  return (
    <LinearGradient
      className="w-full h-80 relative container "
      colors={[colors.blue["500"], colors.blue["800"]]}
    >
      <View className="pt-36  pb-6  ">
        <Text className="text-white font-regular text-label">
          Total que você possui
        </Text>
        <Text className="text-white font-medium text-4xl">R$ {data.total}</Text>
      </View>
      <Separator color={colors.blue["400"]} />
      <View className="flex flex-row justify-between">
        <Summary
          data={data.input}
          icon={{ name: "arrow-upward", color: colors.green["500"] }}
        />
        <Summary
          data={data.output}
          icon={{ name: "arrow-downward", color: colors.red["400"] }}
          isLeft={true}
        />
      </View>
    </LinearGradient>
  );
}
