import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View, Image } from "react-native";

import LittleLemonHeader from "./components/LittleLemonHeader";
import LittleLemonFooter from "./components/LittleLemonFooter";
import WelcomeScreen from "./src/screens/WelcomeScreen";
import MenuItems from "./components/MenuItems";
import MenuScreen from "./src/screens/MenuScreen";
import FeedbackForm from "./components/FeedbackForm";
import LoginScreen from "./src/screens/LoginScreen";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { Ionicons } from "@expo/vector-icons";

//Declare Navigator Variable
const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

function LogoTitle() {
  return (
    <Image
      source={require("./img/logo_lemon.png")}
      style={{
        height: 40,
        width: 300,
        resizeMode: "contain",
        alignSelf: "center",
      }}
    />
  );
}
export default function App() {
  // return (
  return (
    <NavigationContainer>
      <View style={styles.container}>
        <Drawer.Navigator
          useLegacyImplementation
          initialRouteName="Welcome"
          //  screenOptions={{drawerPosition:"Right"}}
        >
          <Drawer.Screen name="Welcome" component={WelcomeScreen} />
          <Drawer.Screen name="Login" component={LoginScreen} />
          <Drawer.Screen name="Menu" component={MenuItems} />
        </Drawer.Navigator>

        {/* <Tab.Navigator 
        screenOptions={
          ({route}) => ({
            tabBarIcon: ({focused,color,size}) => {
              let iconName;

              if(route.name === 'Welcome'){
                  iconName = focused ? 'information-circle' : 'information-circle-outline';
              }
              else if (route.name === 'Menu'){
                 iconName = focused ? 'list-box' : 'list';
              }
              else if (route.name === 'Login'){
                 iconName = focused ? 'log-in' : 'log-in-outline';
              }
              return <Ionicons name = {iconName} size={size} color={color} />;
            },
            tabBarActiveTintColor: 'tomato',
            tabBarInactiveTintColor: 'gray',
          })
        } >
            <Tab.Screen name = "Login" component={LoginScreen} />
          <Tab.Screen name = "Welcome" component={WelcomeScreen} />
          <Tab.Screen name = "Menu" component={MenuItems} />
        
        </Tab.Navigator> */}

        {/* <LittleLemonHeader /> */}
        {/* <Stack.Navigator
          initialRouteName="Login"
          screenOptions={{
            headerStyle: { backgroundColor: "#eaa441ff", height: 20 },
            headerTintColor: "#150f0fff",
            headerTitleStyle: { fontWeight: "bold" },
          }}
        >
          <Stack.Screen
            name="Welcome"
            component={WelcomeScreen}
            options={{
              title: "Home",
              headerTitleAlign: "center", // แนะนำให้ใช้ร่วมกันเพื่อให้ดูดี
              headerTitleStyle: { fontSize: 16 }, // ลดขนาดตัวอักษรลงด้วย
              headerHeight: 20,  // ลดความสูงรวมของ Header (ค่าเริ่มต้นประมาณ 56)
              headerTitle: (props) => <LogoTitle {...props} />
            }}
          />
          <Stack.Screen
            name="Menu"
            component={MenuScreen}
            options={{ title: "Menu" }}
          />
          <Stack.Screen
            name="Login"
            component={LoginScreen}
            options={{ title: "Login" , headerTitleAlign: 'center'}}
          />
        </Stack.Navigator> */}
      </View>
      {/* <View style={styles.footer}>
        <LittleLemonFooter />
      </View> */}
    </NavigationContainer>
  );
  //   <>
  //   <NavigationContainer>
  //     <Stack.Navigator initialRouteName = "Welcome">
  //
  //       <Stack.Screen name = "Welcome" component = {WelcomeScreen} />
  //       <Stack.Screen name = "Menu" component = {MenuScreen} />
  //       <Stack.Screen name = "Login" component = {LoginScreen} />
  //       <Stack.Screen name = "Feedback" component = {FeedbackForm} />
  //
  //     </Stack.Navigator>

  //     {/* <View style={styles.container}>
  //       <LittleLemonHeader />
  //       <WelcomeScreen /> */}
  //       {/* <MenuItems /> */}
  //       {/* <MenuScreen /> */}
  //       {/* <LoginScreen /> */}
  //       {/* <FeedbackForm /> */}
  //     {/* </View> */}

  //     </NavigationContainer>
  //   </>
  // );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#485851ff",
  },
  footer: {
    backgroundColor: "#373938ff",
  },
});
