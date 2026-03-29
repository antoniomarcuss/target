import { Stack } from "expo-router";
import "../../global.css";

import {
  useFonts,
  Inter_400Regular,
  Inter_500Medium,
  Inter_700Bold,
} from "@expo-google-fonts/inter";
import { Loading } from "./componentes/loading";
import { fontFamily } from "../theme/fonts";

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    [fontFamily.regular]: Inter_400Regular,
    [fontFamily.medium]: Inter_500Medium,
    [fontFamily.bold]: Inter_700Bold,
  });

  if (!fontsLoaded) {
    return <Loading />;
  }
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: "#0000" },
        animation: "slide_from_right",
      }}
    />
  );
}
