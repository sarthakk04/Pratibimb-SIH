import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import RootTabs from "./src/navigation";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { HistoryProvider } from "./src/contexts/HistoryContext";
import "./global.css";  
import "react-native-gesture-handler";

export default function App() {
  return (
    <SafeAreaProvider>
      <HistoryProvider>
        <NavigationContainer>
          <RootTabs />
        </NavigationContainer>
      </HistoryProvider>
    </SafeAreaProvider>
  );
}
