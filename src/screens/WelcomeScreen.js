import * as React from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Image,
  useColorScheme,
  useWindowDimensions,
  Pressable,
} from "react-native";

import { useDeviceOrientation , useClipboard} from "@react-native-community/hooks";

export default function WelcomeScreen({navigation}) {
  const colorScheme = useColorScheme();
  const window = useWindowDimensions();
  const orientation = useDeviceOrientation();
  // const [data, setData] = useClipboard();
  console.log('is orientation portrait: ', orientation.portrait) 
console.log('is orientation landscape: ', orientation.landscape) 
  return (
    <ScrollView
      style={[
        styles.container,
        colorScheme === "light"
          ? { backgroundColor: "#333333" }
          : { backgroundColor: "green" },
      ]}
    >
      <View style={styles.headerSection}>
        <Image
          resizeMode="contain"
          style={styles.logo}
          source={require("../../img/logo_lemon.png")}
          accessible={true}
          accessibilityLabel={"Little Lemon Logo"}
        />

        <Text style={styles.welcomeText}>Welcome to Little Lemon</Text>
      </View>

      <Text style={[styles.descriptionText,
        colorScheme === "light"
          ? { color: "#c7d252ff" }
          : { color: "#EDEFEE" }
      ]}>
        Little Lemon is a charming neighborhood bistro that serves simple food
        and classic cocktails in a lively but casual environment. We would love
        to hear more about your experience with us!
      </Text>
      <Pressable onPress={() => navigation.navigate('Menu')} >
        <Text style={styles.buttonText}>View Menu</Text>
      </Pressable>

      {/* <View style={styles.dimensionSection}>
        <Text style={styles.regular}>Window Dimension:</Text>
        <Text>Height:{window.height}</Text>
        <Text>Width:{window.width}</Text>
        <Text>Font Scale: {window.fontScale}</Text>
      </View> */}
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  welcomeText: {
    padding: 20,
    fontSize: 36,
    color: "#EDEFEE",
    textAlign: "center",
  },
  descriptionText: {
    fontSize: 24,
    padding: 20,
    marginVertical: 8,
    color: "#EDEFEE",
    textAlign: "center",
  },
  headerSection: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 70,
  },
  logo: { width: 100, height: 100, borderRadius: 20 },
  dimensionSection: {
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    paddingHorizontal: 60,
    backgroundColor: 'white',
    width: '80%',
  },
  buttonText:{
    fontSize: 18,
    backgroundColor: '#b2ec86ff',
    borderRadius: 48,
    marginVertical: 20,
    flexDirection: 'row',
    alignSelf: 'center',
    padding: 10,
  }
});
