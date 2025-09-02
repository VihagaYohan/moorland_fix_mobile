import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>Edit app/index.tsx to edit this screen.</Text>
      <Link href="/home">Go to home</Link>
      <Link href="/profile">Go to profile</Link>
      <Link href="/missing-route">Missing route</Link>
      <Link href="/(tabs)/appointments">tab</Link>
    </View>
  );
}
