import {
  ScrollView,
  Text,
  StyleSheet,
  TextInput,
  View,
  KeyboardAvoidingView,
  Platform,
  Pressable,
} from "react-native";

import React, { useState } from "react";
export default function LoginScreen({navigation}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loggedIn, setloggedIn] = useState(false);
  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView>
        <Text style={styles.headerText}>Welcome to Little Lemon</Text>
        {loggedIn && <Text style={styles.regularText}>Login to continue </Text>}
        {!loggedIn && (
          <Text style={styles.regularText}>You are logged in! </Text>
        )}
        <View style={styles.inputTextContainer}>
          {loggedIn && (
            <TextInput
              style={styles.inputText}
              value={email}
              onChangeText={setEmail}
              placeholder="email"
              keyboardType="email-address"
            />
          )}
          {loggedIn && (
            <TextInput
              style={styles.inputText}
              value={password}
              onChangeText={setPassword}
              placeholder="password"
              secureTextEntry={true}
              maxLength={10}
            />
          )}
          {loggedIn && (
            <Pressable
              style={styles.button}
              onPress={() => {
                // setloggedIn(!loggedIn);
                  navigation.navigate('Welcome');
              }}
            >
              <Text style={styles.buttonText}>Login</Text>
            </Pressable>
          )}

          {!loggedIn && (
            <Pressable
              style={styles.button}
              onPress={() => {
               setloggedIn(!loggedIn);
             
              }}
            >
              <Text style={styles.buttonText}>Back To Login</Text>
            </Pressable>
          )}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
     backgroundColor: "#373938ff",
  },
  headerText: {
    padding: 40,
    fontSize: 30,
    color: "#EDEFEE",
    textAlign: "center",
  },
  regularText: {
    fontSize: 24,
    padding: 20,
    marginVertical: 8,
    color: "#EDEFEE",
    textAlign: "center",
  },
  inputText: {
    height: 40,
    color: "blue",
    backgroundColor: "#EDEFEE",
    paddingHorizontal: 20,
  },
  inputTextContainer: {
    marginBottom: 20,
    height: 100,
    justifyContent: "space-between",
  },
  button: {
    marginTop: 20,
    fontSize: 24,
    color: "#EDEFEE",
    backgroundColor: "#e3fa35ff",
    width: "50%",
    alignItems: "center",
    padding: 10,
    borderRadius: 5,
    alignSelf: "center",
  },
  buttonText: {
    fontSize: 18,
    fontWeight: "bold",
  },
});
