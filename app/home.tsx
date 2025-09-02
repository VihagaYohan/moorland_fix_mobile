import { Button, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// store
import useAppStore from "@/store/store";

const HomePage = () => {
  const theme = useAppStore((state: any) => state.theme);
  const state: any = useAppStore((state) => state);

  const changeTheme = () => {
    state.toggleTheme();
  };

  return (
    <SafeAreaView>
      <Text>Hello {theme}</Text>

      <Button title="Toggle theme" onPress={() => changeTheme()} />
    </SafeAreaView>
  );
};

export default HomePage;
