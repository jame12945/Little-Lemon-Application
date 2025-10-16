import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";

import LittleLemonHeader from "./components/LittleLemonHeader";
import LittleLemonFooter from "./components/LittleLemonFooter";
import WelcomeScreen from "./src/screens/WelcomeScreen";
import MenuItems from "./components/MenuItems";
import MenuScreen from "./src/screens/MenuScreen";
import FeedbackForm from "./components/FeedbackForm";
import LoginScreen  from "./src/screens/LoginScreen";
export default function App() {
  return (
    <>
      <View style={styles.container}>
        <LittleLemonHeader />
        {/* <WelcomeScreen /> */}
        {/* <MenuItems /> */}
        {/* <MenuScreen /> */}
        <LoginScreen />
        {/* <FeedbackForm /> */}
      </View>

      <View style={styles.footer}>
        <LittleLemonFooter />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#373938ff",
  },
  footer: {
    backgroundColor: "#373938ff",
  },
});
