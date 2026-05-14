import { StatusBar } from "expo-status-bar";
import React from "react";
import { DashboardPage } from "./src/pages/dashboard";
import { Providers } from "./src/provider/providers";

export default function App() {
  return (
    <Providers>
      <StatusBar style="dark" />
      <DashboardPage />
    </Providers>
  );
}
