import * as React from "react";
import { View, Text, ScrollView,StyleSheet } from "react-native";

export default function WelcomeScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text
        style={styles.welcomeText}>
        Welcome to Little Lemon
      </Text>
      <Text
        style={styles.descriptionText}>
        Little Lemon is a charming neighborhood bistro that serves simple food
        and classic cocktails in a lively but casual environment. We would love
        to hear more about your experience with us!
      </Text>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  welcomeText: {
    padding: 40,
    fontSize: 36,
    color: '#EDEFEE',
    textAlign: 'center',
  },
  descriptionText: {
    fontSize: 24,
    padding: 20,
    marginVertical: 8,
    color: '#EDEFEE',
    textAlign: 'center',
  },
});

// import *  as React from 'react';
// import { View, Text } from 'react-native';

// export default function WelcomeScreen() {
//   return (
//     <View style = {{flex: 0.5 , alignItems: 'center', justifyContent: 'center', paddingTop: 40, backgroundColor: '',paddingHorizontal: 20}}>
//       <Text style = {{fontSize: 30 , color: 'white', textAlign: 'center'}}>Welcome to the {"\n"}<Text style = {{fontWeight: "bold"}}>Little Lemon</Text> </Text>
//       <View style = {{paddingTop: 20}}>
//         <Text style = {{fontSize: 20 , color: 'white', textAlign: 'center'}}>
//             The Little Lemon app already has a header and footer component, and now you have been asked to create a Welcome screen for the app. This screen will contain a welcome message as demonstrated below:
//         </Text>
//       </View>

//     </View>
//   );
// }
