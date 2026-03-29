import {
  ActivityIndicator,
  Text,
  TouchableOpacity,
  TouchableOpacityProps,
} from "react-native";
import { colors } from "../../../theme/colors";

type ButtonProps = TouchableOpacityProps & {
  title: string;
  isProcessing?: boolean;
};

export function Button({ title, isProcessing = false, ...rest }: ButtonProps) {
  return (
    <TouchableOpacity
      className={`px-6 py-4 rounded-lg  flex items-center justify-center m-auto  bg-blue-700  w-full  `}
      activeOpacity={0.7}
      disabled={isProcessing}
      {...rest}
    >
      <Text className={`font-medium text-base text-center text-white `}>
        {isProcessing ? (
          <ActivityIndicator size="small" color={colors.white} />
        ) : (
          title
        )}
      </Text>
    </TouchableOpacity>
  );
}
