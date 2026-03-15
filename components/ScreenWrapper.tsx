import { StatusBar } from "expo-status-bar";
import { ColorValue, View, ViewStyle } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export type ScreenWrapperProps = {
  style?: ViewStyle;
  bg?: ColorValue | undefined;
  children: React.ReactNode;
};

const ScreenWrapper = ({ style, bg, children }: ScreenWrapperProps) => {
  const { top, bottom } = useSafeAreaInsets();
  const paddingTop = top > 0 ? top + 5 : 30;

  return (
    <View style={{ flex: 1, paddingTop, backgroundColor: bg }}>
      <StatusBar style="dark" />
      {children}
    </View>
  );
};

export default ScreenWrapper;
