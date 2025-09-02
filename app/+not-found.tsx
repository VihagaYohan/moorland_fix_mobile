import { Link } from "expo-router";
import { Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const NotFound = () => {
  return (
    <SafeAreaView>
      <Text>Not found</Text>
      <Link href="/">Go to home</Link>
    </SafeAreaView>
  );
};

export default NotFound;
