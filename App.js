import React from "react";
import { ThemeProvider } from "./context/ThemeContext";
import { DevicesProvider } from "./context/DevicesContext";
import AppNavigator from "./navigation/AppNavigator";

export default function App() {
  return (
    <ThemeProvider>
      <DevicesProvider>
        <AppNavigator />
      </DevicesProvider>
    </ThemeProvider>
  );
}
