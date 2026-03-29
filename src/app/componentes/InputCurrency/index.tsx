import { Text, View } from "react-native";
import { colors } from "../../../theme/colors";

import Input, { CurrencyInputProps } from "react-native-currency-input";

type Props = CurrencyInputProps & {
  label: string;
};

export function InputCurrency({ label, ...rest }: Props) {
  return (
    <View>
      <Text className="label">{label}</Text>
      <Input
        className="font-medium text-[16px] border border-gray-200 border-t-0 border-r-0 border-l-0 border-b-2 mb-4 pb-3"
        prefix="R$ "
        delimiter="."
        separator=","
        precision={2}
        minValue={0}
        placeholderTextColor={colors.gray[400]}
        {...rest}
      />
    </View>
  );
}
