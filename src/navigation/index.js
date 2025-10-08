import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import MainScreen from "../screens/MainScreen";
import HistoryScreen from "../screens/HistoryScreen";
import ProfileScreen from "../screens/ProfileScreen";
import { View, Text, StyleSheet, Dimensions, SafeAreaView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

const Tab = createBottomTabNavigator();
const { width: screenWidth } = Dimensions.get("window");

export default function RootTabs() {
  return (
    <SafeAreaView style={styles.container}>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarStyle: styles.tabBar,
          tabBarBackground: () => (
            <LinearGradient
              colors={["#ffffff", "#f8fafc"]}
              style={styles.tabBarBackground}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            />
          ),
          tabBarItemStyle: styles.tabBarItem,
          tabBarShowLabel: true,
          tabBarActiveTintColor: "#6366f1",
          tabBarInactiveTintColor: "#9ca3af",
          tabBarLabelStyle: styles.tabBarLabel,
        }}
      >
        {/* Your tab screens remain the same */}
        <Tab.Screen
          name="Scanner"
          component={MainScreen}
          options={{
            tabBarIcon: ({ focused, color, size }) => (
              <View
                style={[
                  styles.iconContainer,
                  focused && styles.iconContainerFocused,
                ]}
              >
                <Ionicons
                  name={focused ? "scan" : "scan-outline"}
                  size={focused ? 26 : 24}
                  color={color}
                />
                {focused && <View style={styles.activeDot} />}
              </View>
            ),
            tabBarLabel: ({ focused, color }) => (
              <Text
                style={[
                  styles.label,
                  { color },
                  focused && styles.labelFocused,
                ]}
              >
                Scanner
              </Text>
            ),
          }}
        />
        <Tab.Screen
          name="History"
          component={HistoryScreen}
          options={{
            tabBarIcon: ({ focused, color, size }) => (
              <View
                style={[
                  styles.iconContainer,
                  focused && styles.iconContainerFocused,
                ]}
              >
                <Ionicons
                  name={focused ? "time" : "time-outline"}
                  size={focused ? 26 : 24}
                  color={color}
                />
                {focused && <View style={styles.activeDot} />}
              </View>
            ),
            tabBarLabel: ({ focused, color }) => (
              <Text
                style={[
                  styles.label,
                  { color },
                  focused && styles.labelFocused,
                ]}
              >
                History
              </Text>
            ),
          }}
        />
        <Tab.Screen
          name="Profile"
          component={ProfileScreen}
          options={{
            tabBarIcon: ({ focused, color, size }) => (
              <View
                style={[
                  styles.iconContainer,
                  focused && styles.iconContainerFocused,
                ]}
              >
                <Ionicons
                  name={focused ? "person" : "person-outline"}
                  size={focused ? 26 : 24}
                  color={color}
                />
                {focused && <View style={styles.activeDot} />}
              </View>
            ),
            tabBarLabel: ({ focused, color }) => (
              <Text
                style={[
                  styles.label,
                  { color },
                  focused && styles.labelFocused,
                ]}
              >
                Profile
              </Text>
            ),
          }}
        />
      </Tab.Navigator>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  tabBar: {
    position: "absolute",
    bottom: 20,
    left: 20,
    right: 20,
    height: 70,
    borderRadius: 20,
    backgroundColor: "transparent",
    borderTopWidth: 0,
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    paddingHorizontal: 10,
    paddingBottom: 0,
  },

  tabBarBackground: {
    flex: 1,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.8)",
  },
  tabBarItem: {
    height: 70,
    paddingVertical: 8,
  },
  tabBarLabel: {
    fontSize: 12,
    fontWeight: "600",
    marginBottom: 8,
  },
  iconContainer: {
    alignItems: "center",
    justifyContent: "center",
    height: 40,
    width: 40,
    borderRadius: 12,
    marginBottom: 4,
    position: "relative",
  },
  iconContainerFocused: {
    backgroundColor: "rgba(99, 102, 241, 0.1)",
    transform: [{ scale: 1.1 }],
  },
  activeDot: {
    position: "absolute",
    top: -2,
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#6366f1",
  },
  label: {
    fontSize: 11,
    fontWeight: "600",
    letterSpacing: 0.3,
  },
  labelFocused: {
    fontWeight: "700",
  },
});
