import { Text, TextInput, TextInputProps, View } from "react-native";
import { colors } from "../../../theme/colors";

type Props = TextInputProps & {
  label: string;
};

export function Input({ label, ...rest }: Props) {
  return (
    <View>
      <Text className="label">{label}</Text>
      <TextInput
        className="font-medium text-[16px] border border-gray-200 border-t-0 border-r-0 border-l-0  border-b-2 mb-4 pb-3"
        placeholderTextColor={colors.gray[400]}
        {...rest}
      />
    </View>
  );
}
